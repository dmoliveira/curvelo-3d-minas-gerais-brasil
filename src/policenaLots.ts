import type {Pair} from './places'
import {milton} from './miltonPlan.ts'
import {frontage,roof} from './survey.ts'

// Viewed from the carriageway. On the odd side the station is the
// distance from Milton. The opposite side starts at the seam of 44/56.
const at=(u:number,v:number)=>milton.world(u,v)
export const odd=frontage(at(-63.341,0),at(-63.341,-1),0,0)
export const even=frontage(at(-51.482,-49.293),at(-51.456,-48.293),0,0)
const end=92.688
export const oddEnd=odd.world(end,0)
export const wallEnd=even.world(-28.681,0)
export const edge44=even.world(11.825,0)
export const evenEnd=even.world(14.021,-.107)
// Keep the separate landside sheds on their survey IDs. The long
// outline at 44 also covers a succession of roofs behind the avenue.
export const rowRoofs=[
  roof(7966,12,'h',[0],[even.world(0,0),edge44,at(-45.729,-37.651),at(-45.71,-38.446),
    at(-39.613,-38.872),at(-38.524,-30.763),at(-15.045,-33.58),at(-15.316,-43.886),
    at(-17.755,-43.572),at(-18.65,-51.88),at(-41.452,-49.567)]),
  roof(16734,7,'h',[],[even.world(-28.681,0),even.world(-22.624,0),at(-30.76,-68.592),at(-29.103,-74.71)]),
  roof(16063,9,'h',[0],[odd.world(42.827,0),odd.world(55.541,0),at(-71.276,-55.215),
    at(-71.269,-49.077),at(-81.781,-46.614),at(-81.036,-41.32)]),
  roof(18264,8,'b',[],[odd.world(55.659,-3.222),odd.world(61.964,-3.222),at(-83.063,-60.423),at(-82.583,-55.628)]),
  roof(18066,8,'h',[],[odd.world(77.726,-4.064),odd.world(84.599,-4.064),at(-86.753,-88.11),at(-85.937,-82.677)]),
  roof(8909,8,'h',[0],[odd.world(84.636,-3.353),odd.world(92.396,-3.353),at(-78.3,-97.491),at(-79.842,-88.114)])
]
export const pastureLine=[at(-97.111,-87.133),at(-79.616,-98.927),oddEnd,
  at(-58.899,-92.749),at(-53.926,-92.494),at(-53.114,-85.226),wallEnd,at(-29.103,-74.71)]
export const bankTrees:[number,number,number,number][]=[
  [-61.942,-46.128,4.132,3.547],[-61.975,-52.992,4.262,3.644],[-61.56,-85.765,4.147,3.459],
  [-53.641,-60.318,3.933,2.788],[-53.812,-65.238,4.123,2.766],[-53.897,-69.637,3.972,2.719],
  [-53.922,-74.934,3.841,2.791]
]
// The pasture contains only scattered crowns in the first rows.
// Small, distant silhouettes sit beyond the wire, clear of the footway.
export const grazing:[number,number,number,number][]=[
  [-57.361,-135.338,.471,0xf2e7ce],[-42.683,-142.475,1.084,0xd4cdb3],[-37.471,-140.453,3.319,0x924b2b]
]
export const pastureTrees:[number,number,number,number][]=[
  [-49.913,-143.156,6.882,6.744],[-69.631,-146.087,8.574,10.422],[-76.181,-136.158,9.217,10.188],
  [-83.229,-119.098,7.332,7.684],[-88.744,-110.18,9.891,11.172],[-74.673,-152.937,6.552,7.514],
  [-61.054,-162.456,8.366,11.338],[-49.439,-159.715,9.051,9.301],[-40.133,-158.648,8.015,9.715],
  [-30.034,-145.072,7.638,7.952],[-27.434,-137.311,8.154,9.6]
]
export const litterBasket:Pair=[-53.709,-59.221]
export const endBin:Pair=[-61.42,-81.978]
export const footPost:Pair=[-61.624,-77.517]
export const lastLots=[
  {ring:[even.world(0,0),even.world(0,-8.467),at(-30.841,-50.787),at(-30.76,-68.592),
    at(-29.103,-74.71),wallEnd],safe:at(-52.913,-53.182)},
  {ring:[odd.world(55.541,0),oddEnd,at(-78.3,-97.491),at(-81.486,-77.352),
    at(-81.417,-55.297)],safe:at(-62.466,-58.346)}
]
