import vm from "node:vm";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const source=readFileSync("app.js","utf8");
const body=source.slice(source.indexOf("function getFilteredRecords()"),source.indexOf("function render() {"));
const state={records:[{id:"A",type:"land",lon:127,lat:37},{id:"B",type:"forest",lon:128,lat:38}],favorites:new Set()};
const pins=new Set();
class Feature {constructor(obj){this.o=obj} get(k){return this.o[k]} set(k,v){this.o[k]=v} getGeometry(){return this.o.geometry}}
const ctx={state,Feature,Point:class {setCoordinates(){}},fromLonLat:p=>p,
 markerSource:{getFeatures:()=>[...pins],addFeature:p=>pins.add(p),removeFeature:p=>pins.delete(p)},
 selectionSource:{getFeatures:()=>[new Feature({recordId:"A"})]},
 selectionLayer:{setVisible:v=>ctx.visible=v}};
for(const [kind,expected] of [["all","AB"],["forest","B"],["favorite",""],["all","AB"]]){
 state.filter=kind;
 vm.runInNewContext(body+";syncParcelMarkers(getFilteredRecords())",ctx);
 assert.equal([...pins].map(p=>p.get("recordId")).sort().join(""),expected);
 assert.equal(ctx.visible,expected.includes("A"));
}
