import {Matrix4} from 'three'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import type {Batch,Walls} from './kit'
import {churchTable,churchHeight} from './raised'
import {markings} from './pedroStreet'

const pi=Math.PI,white=0xfff7e9,red=0xb93528,ink=0x323433
const laneZ=(x:number)=>-314.86-(x-153.45)*1.28/51.28

function portal(table:Surface,ground:Ground){
  const {x,z,yaw,top,run,side,landing}=churchTable,c=Math.cos(yaw),s=Math.sin(yaw)
  const grade=(u:number,v:number)=>ground(u,v)+churchHeight(u,v)
  // End each patch right on the break of slope. Rebase its UVs on the
  // centre of the crossing to line up both the pavers and the paint.
  const ix=table.uv.length
  for(const [u,w] of [[0,top*2],[-top-run/2,run],[top+run/2,run]]){
    for(const [v,d] of [[0,side*2],[-side-landing/2,landing],[side+landing/2,landing]])
      table.grid(x+u*c+v*s,z+v*c-u*s,w,d,yaw,.019,grade,.345)
  }
  for(let i=ix;i<table.uv.length;i+=2){
    const u=table.uv[i]-x,v=-table.uv[i+1]-z
    table.uv[i]=u*c-v*s
    table.uv[i+1]=-v*c-u*s
  }
}

function sign(b:Batch,walls:Walls,ground:Ground,x:number,side:number){
  const z=laneZ(x)+side*3.479
  const post=b.at(x,ground(x,z),z,churchTable.yaw-pi/2)
  post.add('post',0x5d5e59,0,1.47,0,.059,2.94,.059)
  post.box(white,0,2.129,.043,.535,.578,.029)
  post.letters('E',ink,0,2.132,.066,.242,.411)
  post.add('ring',red,0,2.132,.082,.493,.493,.381)
  post.box(red,0,2.132,.104,.446,.048,.016,0,-.883)
  if(side>0){
    post.add('disk',white,0,2.654,.053,.547,.547,1)
    post.add('ring',red,0,2.654,.071,.564,.564,.29)
    post.box(ink,-.052,2.589,.075,.061,.241,.019)
    post.box(ink,.031,2.697,.075,.226,.065,.02)
    post.add('gable',ink,.12,2.697,.092,.201,.111,.018,0,-pi/2)
    post.box(red,0,2.654,.115,.498,.047,.016,0,-.869)
    post.add('octagon',white,0,3.239,0,.652,.055,.652,0,0,pi/2)
    post.add('octagon',red,0,3.239,.041,.607,.033,.607,0,0,pi/2)
    post.letters('PARE',white,0,3.239,.067,.466,.241)
  }
  walls.add(x,z,.081,.081)
}

export function travessaCrossing(b:Batch,walls:Walls,ground:Ground,table:Surface){
  portal(table,ground)
  const mark=markings(b,ground)
  // The Travessa has a flush crossing at the end and a table only
  // in front of the Matriz. Leave a curb cut matching each one.
  for(const s of [-1,1]){
    for(const [from,to] of [[157.567,165.233],[175.799,195.592],[199.124,200.011]]){
      const count=Math.ceil((to-from)/1.385),len=(to-from)/count
      for(let i=0;i<count;i++){
        const x=from+(i+.5)*len,z=laneZ(x)+3.078*s
        b.box(i%3?0xb5ada1:0xc1b8ab,x,ground(x,z),z,len-.012,.208,.172,churchTable.yaw)
      }
      mark(from,laneZ(from)+s*2.82,to,laneZ(to)+s*2.82,.237,0x78716a,.017)
    }
    sign(b,walls,ground,194.677,s)
  }
  mark(194.142,laneZ(194.142)-2.848,194.284,laneZ(194.284)+2.848,.287,0xe2daca,.024)
  const text=b.at(191.713,ground(191.713,laneZ(191.713))+.025,laneZ(191.713),churchTable.yaw-pi/2)
  text.transform.multiply(new Matrix4().makeRotationX(-pi/2))
  text.letters('PARE',0xc6c1b8,0,0,0,4,2.69)
}
