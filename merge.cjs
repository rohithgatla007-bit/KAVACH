const fs=require('fs'),assert=require('assert'),read=f=>fs.readFileSync(f,'utf8'),html=read('KAVACH-0.7.html'),src=html.split('<script>')[1].split('</script>')[0]
let els={},Option=class{},document={getElementById:id=>els[id]??={value:id==='input'?'id,'+html.split('false>id,')[1].split('</textarea>')[0]:'',style:{},selectedIndex:0,replaceChildren(){},append(){},add(){}},createElement:()=>({append(){},style:{}})}
eval(src+`
let raw=read('samples/KAVACH-Merge.conf')
load(()=>parse(raw),'Lab')
assert.equal(shown.length,2)
assert.equal(shown[0].mergeWith,'102')
for(let s of ['set nat enable','set action deny','set schedule "holiday"','set ips-sensor "different"','set logtraffic disable','set service "HTTPS"']){
 let x=raw.replace('set service "Portal"','set service "Portal"'+String.fromCharCode(10)+s)
 if(s.includes('action')||s.includes('schedule')||s.includes('logtraffic'))x=raw.replace('edit 102'+raw.split('edit 102')[1].split('next')[0],'edit 102'+raw.split('edit 102')[1].split('next')[0]+s+String.fromCharCode(10))
 assert(!parse(x).rules[0].mergeWith,s)
}
activity(read('samples/KAVACH-Hits.csv'));refresh()
for(let [k,n] of [[8,1],[9,2],[10,1],[1,3]]){
 $('view').selectedIndex=k;refresh();assert.equal(shown.length,n)
}
console.log(compactSheet().Policies.map(a=>a.slice(5,8)))
`)
