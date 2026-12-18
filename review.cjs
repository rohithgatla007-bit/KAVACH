const fs=require('fs'),assert=require('assert'),read=f=>fs.readFileSync(f,'utf8'),html=read('KAVACH-0.7.html'),src=html.split('<script>')[1].split('</script>')[0]
let els={},Option=class{},document={getElementById:id=>els[id]??={value:id==='input'?'id,'+html.split('false>id,')[1].split('</textarea>')[0]:'',style:{},selectedIndex:0,replaceChildren(){},append(){},add(){}},createElement:()=>({append(){},style:{}})}
eval(src+`
$('example').onclick()
console.log(els.err.textContent,els.brief.textContent,shown.map(r=>r.id))
assert.deepEqual(shown.map(r=>r.id),['15','12','13'])
$('view').selectedIndex=1;refresh();assert.equal(shown.length,6)
load(()=>parse(read('samples/sample.conf')),'Original');assert(shown.some(r=>r.id==='16'))
load(()=>parse(read('samples/FortiGate-10000.conf')),'Lab');console.log(els.brief.textContent,shown.length)
assert.equal(shown.length,4000)
assert.deepEqual(drawPie(db.rules),[1000,1000,2000,0,5000,1000])
$('view').selectedIndex=2;refresh();assert.equal(shown.length,1000)
$('vd').selectedIndex=1;$('vd').value='Lab01';refresh();assert.equal(shown.length,50)
assert.equal($('brief').textContent,'200 of 500')
$('q').value='no_policy_matches_this';refresh();assert.equal(shown.length,0);assert.equal($('brief').textContent,'200 of 500')
console.log('passed')
`)
