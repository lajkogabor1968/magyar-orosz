'use strict';
(()=>{
function record(old,kind,now){
 const base=old&&typeof old==='object'?old:{};
 const counts={...(base.counts||{})};
 const errors=Number.isInteger(base.errors)&&base.errors>=0?base.errors:0;
 if(!['recognition','accent','writing','unknown','alternative'].includes(kind))return base;
 counts[kind]=(Number.isInteger(counts[kind])?counts[kind]:0)+1;
 return {...base,counts,errors:errors+(kind==='alternative'?0:1),active:true,consecutive:0,lastKind:kind,lastAt:now,nextReview:now};
}
function complete(old,both,now){
 if(!old?.active||!both||(Number.isFinite(old.nextReview)&&old.nextReview>now))return old;
 const consecutive=(Number.isInteger(old.consecutive)?old.consecutive:0)+1;
 return {...old,consecutive,active:consecutive<2,lastSuccess:now,nextReview:now+86400000};
}
function queue(rows,lookup,now){
 return rows.filter(r=>{const x=lookup(r);return x?.active&&(!Number.isFinite(x.nextReview)||x.nextReview<=now)})
 .sort((a,b)=>{const x=lookup(a),y=lookup(b);return (y.errors||0)-(x.errors||0)||(x.lastAt||0)-(y.lastAt||0)});
}
window.TanmuhelyA1Mistakes={record,complete,queue};
})();
