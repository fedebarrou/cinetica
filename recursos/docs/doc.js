/* Cinetica · render de documentos desde el markdown propio (::cover::, ::scorecard::, ::finding::, tablas) */
(function(){
  function esc(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  function inline(s){
    s = esc(s);
    s = s.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
    s = s.replace(/\*(.+?)\*/g,'<em>$1</em>');
    s = s.replace(/`(.+?)`/g,'<code>$1</code>');
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
    s = s.replace(/✓/g,'<span class="ok">✓</span>')
         .replace(/✗/g,'<span class="no">✗</span>')
         .replace(/⚠/g,'<span class="warn">⚠</span>');
    return s;
  }
  function scoreColor(n){ return n>=70 ? '#3C9A57' : n>=50 ? '#F5821F' : '#E0701A'; }
  function sevClass(s){
    s=(s||'').toLowerCase();
    if(s.indexOf('crít')>=0||s.indexOf('crit')>=0) return 'critico';
    if(s.indexOf('alto')>=0) return 'alto';
    if(s.indexOf('medio')>=0) return 'medio';
    return 'bajo';
  }

  function renderTable(rows){
    // rows: array of raw "| a | b |" lines; row[1] is separator
    function cells(line){
      var p = line.trim().replace(/^\|/,'').replace(/\|$/,'').split('|');
      return p.map(function(c){ return c.trim(); });
    }
    var head = cells(rows[0]);
    var body = rows.slice(2).map(cells);
    var h = '<div class="tbl"><table><thead><tr>' +
      head.map(function(c){ return '<th>'+inline(c)+'</th>'; }).join('') +
      '</tr></thead><tbody>';
    body.forEach(function(r){
      h += '<tr>' + r.map(function(c){ return '<td>'+inline(c)+'</td>'; }).join('') + '</tr>';
    });
    return h + '</tbody></table></div>';
  }

  function renderScorecard(lines){
    var items = [];
    lines.forEach(function(l){
      var m = l.match(/^(.+?):\s*(\d+)\s*$/);
      if(m) items.push([m[1].trim(), parseInt(m[2],10)]);
    });
    var h = '<div class="scorecard">';
    items.forEach(function(it){
      var isG = /global/i.test(it[0]);
      h += '<div class="sc-row'+(isG?' global':'')+'">' +
        '<div class="sc-label">'+esc(it[0])+'</div>' +
        '<div class="sc-bar"><div class="sc-fill" style="width:'+it[1]+'%;background:'+scoreColor(it[1])+'"></div></div>' +
        '<div class="sc-num"'+(isG?'':' style="color:'+scoreColor(it[1])+'"')+'>'+it[1]+'</div>' +
      '</div>';
    });
    return h + '</div>';
  }

  function renderFinding(sev, bodyLines){
    var text = bodyLines.join(' ').trim();
    var rec = '';
    var idx = text.indexOf('*Recomendación:*');
    if(idx<0) idx = text.indexOf('*Recomendación*');
    if(idx>=0){
      rec = text.slice(idx).replace(/^\*Recomendación:?\*\s*/,'').trim();
      text = text.slice(0,idx).trim();
    }
    var cls = sevClass(sev);
    var h = '<div class="finding sev-'+cls+'">' +
      '<span class="sev">'+esc(sev.trim())+'</span>' +
      '<div class="f-body">'+inline(text)+'</div>';
    if(rec) h += '<div class="f-rec"><b>Recomendación</b>'+inline(rec)+'</div>';
    return h + '</div>';
  }

  function parseCover(lines){
    var o = {};
    lines.forEach(function(l){
      var m = l.match(/^(\w+):\s*(.*)$/);
      if(m) o[m[1]] = m[2].trim();
    });
    return o;
  }

  function render(md, opts){
    opts = opts || {};
    var lines = md.replace(/\r/g,'').split('\n');
    var out = '', cover = null;
    var i = 0, n = lines.length;
    function readUntilEnd(){
      var buf = [];
      i++; // skip opener
      while(i<n && lines[i].trim() !== '::end::'){ buf.push(lines[i]); i++; }
      i++; // skip ::end::
      return buf;
    }
    while(i<n){
      var line = lines[i];
      var t = line.trim();
      if(t === ''){ i++; continue; }
      if(t === '::cover::'){ cover = parseCover(readUntilEnd()); continue; }
      if(t === '::scorecard::'){ out += renderScorecard(readUntilEnd()); continue; }
      if(t.indexOf('::finding::') === 0){ var sev = t.replace('::finding::','').trim(); out += renderFinding(sev, readUntilEnd()); continue; }
      if(t.indexOf('# ') === 0){ out += '<h1>'+inline(t.slice(2))+'</h1>'; i++; continue; }
      if(t.indexOf('## ') === 0){ out += '<h2>'+inline(t.slice(3))+'</h2>'; i++; continue; }
      if(t.indexOf('|') === 0){
        var tbl=[]; while(i<n && lines[i].trim().indexOf('|')===0){ tbl.push(lines[i]); i++; }
        out += renderTable(tbl); continue;
      }
      if(t.indexOf('> ') === 0){
        var bq=[]; while(i<n && lines[i].trim().indexOf('>')===0){ bq.push(lines[i].trim().replace(/^>\s?/,'')); i++; }
        out += '<blockquote><p>'+inline(bq.join(' '))+'</p></blockquote>'; continue;
      }
      if(/^[-*]\s/.test(t)){
        var ul=[]; while(i<n && /^[-*]\s/.test(lines[i].trim())){ ul.push(lines[i].trim().replace(/^[-*]\s/,'')); i++; }
        out += '<ul>'+ul.map(function(x){ return '<li>'+inline(x)+'</li>'; }).join('')+'</ul>'; continue;
      }
      if(/^\d+\.\s/.test(t)){
        var ol=[]; while(i<n && /^\d+\.\s/.test(lines[i].trim())){ ol.push(lines[i].trim().replace(/^\d+\.\s/,'')); i++; }
        out += '<ol>'+ol.map(function(x){ return '<li>'+inline(x)+'</li>'; }).join('')+'</ol>'; continue;
      }
      // paragraph (collect until blank or block marker)
      var par=[];
      while(i<n){
        var pl = lines[i].trim();
        if(pl==='' || pl.indexOf('#')===0 || pl.indexOf('|')===0 || pl.indexOf('>')===0 ||
           pl.indexOf('::')===0 || /^[-*]\s/.test(pl) || /^\d+\.\s/.test(pl)) break;
        par.push(pl); i++;
      }
      if(par.length) out += '<p>'+inline(par.join(' '))+'</p>';
    }

    // cover html
    var coverHtml = '';
    if(cover){
      var logo = opts.logo || '../../assets/logo-full-dark.png';
      coverHtml = '<header class="cover"><div class="c-in">' +
        '<img class="logo" src="'+logo+'" alt="'+esc(cover.brand||'')+'">' +
        '<div class="accent"></div>' +
        '<div class="c-eyebrow">'+esc(cover.brand||'Documento')+' · Informe estratégico</div>' +
        '<h1>'+esc(cover.subtitle||opts.title||'')+'</h1>' +
        '<div class="c-meta">' +
          (cover.brand?'<div>Cliente'+'<b>'+esc(cover.brand)+'</b></div>':'') +
          (cover.url?'<div>Sitio<b>'+esc(cover.url.replace(/^https?:\/\//,''))+'</b></div>':'') +
          (cover.date?'<div>Fecha<b>'+esc(cover.date)+'</b></div>':'') +
        '</div>' +
        (cover.read_until?'<div class="c-note">'+esc(cover.read_until)+'</div>':'') +
      '</div></header>';
    }
    return { cover: coverHtml, body: out, meta: cover || {} };
  }

  window.CineticaDoc = {
    mount: function(mdId, opts){
      var el = document.getElementById(mdId);
      var md = el ? el.textContent : '';
      var r = render(md, opts||{});
      var host = document.getElementById('out');
      host.innerHTML = r.cover + '<div class="pad"><div class="doc">'+r.body+'</div></div>';
      if(opts && opts.title) document.title = opts.title + ' · Cinetica';
      // print footer
      var foot = document.createElement('div');
      foot.className='print-foot';
      foot.innerHTML='<span>CINETICA S.A. · '+((r.meta.subtitle)||'')+'</span><span>'+((r.meta.date)||'')+'</span>';
      document.body.appendChild(foot);
    }
  };
})();
