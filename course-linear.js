/* Guided progression is separate from free browsing, while old bookmarks are retained. */
(() => {
 'use strict';
 const threshold=90;
 function pass(score,max){return Number.isInteger(score)&&Number.isInteger(max)&&max>0&&score>=0&&score<=max&&score*100>=threshold*max;}
 function position(state,level,legacyIndex,total){
  const stored=state?.guidedPath?.[level]?.frontier;
  const known=Number.isInteger(stored)&&stored>=0&&stored<=total;
  const frontier=known?stored:Math.min(Math.max(0,Number.isInteger(legacyIndex)?legacyIndex:0),total-1);
  return {frontier,index:Math.min(frontier,total-1),complete:frontier===total,enrolled:known};
 }
 function enter(state,level,legacyIndex,total){
  const next=position(state,level,legacyIndex,total);
  state.guidedPath={...state.guidedPath,[level]:{frontier:next.frontier}};
  return next;
 }
 function advance(state,level,index,total,score,max){
  const route=position(state,level,0,total);
  if(!route.enrolled||index!==route.frontier||!pass(score,max))return false;
  state.guidedPath={...state.guidedPath,[level]:{frontier:Math.min(total,index+1)}};
  return true;
 }
 window.CourseLinear={threshold,pass,position,enter,advance};
})();
