import {squareEdges} from './placement'
import type {Pair} from './places'

export const {park:diagonal,nave:portal,rear:uberaba}=squareEdges
export type Edge=typeof diagonal

// Keep the centre clear. The 1 m canopy layer picks up the larger
// crowns, including the one behind the roof. Smaller trees and recently
// pruned ones follow the two curbs, with a gap at the two crossings.
type Tree=[Edge,number,number,number,number]
export const squareTrees:Tree[]=[
  [uberaba,3.591,-4.853,7.441,8.69],[uberaba,.641,-12.414,8.185,8.65],
  [uberaba,-1.832,-20.224,7.87,8.96],
  [diagonal,-10.164,-6.249,6.82,7.43],[uberaba,21.82,9.29,6.245,7.67],
  [diagonal,.272,-6.24,5.63,6.23],[diagonal,9.26,-6.16,6.35,6.46],
  [diagonal,19.46,-6.228,6.868,7.72],[diagonal,29.12,-6.17,7.138,7.74],
  [diagonal,40.735,-6.139,6.628,7.419],[diagonal,51.452,-6.334,7.881,10.61],
  [portal,9.862,5.46,5.15,5.612],[portal,19.914,5.371,7.5,8.69],
  [portal,32.32,9.622,9.88,13.88],[portal,39.33,5.138,6.33,7.58],
  [portal,47.34,10.296,8.321,10.814],[portal,56.27,5.147,5.953,5.87],
  [uberaba,48.724,5.445,6.086,6.816]
]
export const seedlings:Pair[]=[[30.615,5.052],[40.765,5.02]]
export const seats:[Edge,number,number][]=[
  [diagonal,-6.44,-6.321],[diagonal,3.353,-6.4],[diagonal,12.406,-6.388],
  [diagonal,22.595,-6.38],[diagonal,32.411,-6.342],[diagonal,43.41,-6.411],
  [diagonal,54.664,-6.327],[portal,13.315,5.39],[portal,22.82,5.531],
  [portal,30.439,6.532],[portal,35.26,6.556],[portal,45.636,5.242],[portal,50.083,5.223],
  [portal,59.35,5.256]
]
export const imageSeat:Pair=[71.386,7.406]

export function inGrove(x:number,z:number){
  if(x<6||x>87||z< -771||z> -682)return false
  const [a,c]=diagonal.local(x,z)
  return a> -12.86&&a<73.17&&c>=7.768&&c<43.262
}
export function inSquare(x:number,z:number){
  if(x<25||x>108||z< -798||z> -711)return false
  const [a,b]=diagonal.local(x,z)
  return a<81.16&&b<7.77&&portal.local(x,z)[1]>-3.411&&uberaba.local(x,z)[1]>-1.219
}

// The poles stand immediately behind the continuous north curb, even
// where the street centreline is split at the T facing the sanctuary.
export const northPoles:Pair[]=[[5.168,-3.331],[34.427,-3.251],[69.612,-3.369]]
export function northWalk(x:number,z:number){
  if(x<25||x>109||z< -806||z> -789)return false
  const [u,v]=uberaba.local(x,z)
  return u>3&&u<84&&v>-6.26&&v< -2.61
}

// Closed terraces and side yards share their map and collision extents.
export const northPlots:[number,number,number,number][]=[
  [15.092,-10.312,3.473,11.656],
  [39.567,-5.407,15.214,2.175],
  [21.026,-4.242,8.356,.197],[29.517,-4.242,4.562,.197],
  [21.963,-6.856,3.601,.826],[28.757,-8.175,2.491,.826],
  [31.788,-7.158,.192,5.924],[16.964,-7.471,.221,6.499],
  [25.031,-6.379,.297,4.564],[27.311,-6.379,.297,4.564]
]

// Furniture along the chancel, measured from the north end of the road.
// The first gate has one leaf open into the court, the covered one is shut.
export const courtBenches=[19.88,22.033,28.343,30.597,32.918,37.331,39.523,41.772]
export const courtBins=[18.284,43.426]
export const courtWall:[number,number,number,number,number][]=[
  [14.284,-5.466,1.801,.237,0],[16.422,-6.067,1.239,.128,1.747],
  [17.156,-5.466,1.362,.287,0],[15.638,-11.103,5.073,.261,0],
  [17.566,-8.26,.217,5.674,0],[23.716,-3.318,.254,.254,0],
  [5.977,-3.301,.134,.134,0],
  [33.881,-7.357,20.721,4.154,0],
  [25.233,-10.422,3.63,2.587,0],
  ...courtBenches.map((x):[number,number,number,number,number]=>[x,-4.837,1.681,.545,0]),
  ...courtBins.map((x):[number,number,number,number,number]=>[x,-4.886,.926,.399,0])
]
