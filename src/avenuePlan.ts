import type {Building,Use} from './footprints'
import type {Blocks,Pair} from './places'

// Reconcile the two roof surveys before making the map, collision walls
// and near/distant meshes. Coordinates in this file are east/south metres.
// Keep the original imported records and their source IDs available to QA.
function roof(id:number,halfMetres:number,use:Use,fronts:number[],points:Pair[]):Building{
  const centre=(i:number)=>Math.round(points.reduce((sum,p)=>sum+p[i],0)*100/points.length)
  const x=centre(0),z=centre(1)
  return [x,z,id,halfMetres,use,fronts,...points.flatMap(([u,v])=>[Math.round(100*u)-x,Math.round(100*v)-z])]
}

export const avenueRoofs=[
  // Across JK, MS 17689 merged the white corner house, the blue wall
  // and the office which actually opens onto Sete de Setembro. Keep the
  // narrow side gate, gap to 132 and inset garden at 138 open on the plan.
  roof(17689,11,'h',[0,1],[[255.868,-737.505],[245.997,-735.431],[247.432,-728.387],[257.384,-730.308]]),
  roof(-17062,8,'h',[0],[[261.249,-738.79],[255.868,-737.505],[257.384,-730.308],[261.887,-731.179]]),
  roof(-19419,8,'b',[0],[[247.685,-726.262],[248.497,-720.44],[262.246,-722.307],[260.855,-730.848],
    [251.335,-729.007],[251.739,-726.947]]),
  roof(2134,11,'h',[0],[[274.946,-741.634],[265.423,-739.717],[267.359,-725.917],[276.936,-727.199]]),
  roof(15555,10,'h',[0],[[283.34,-740.663],[276.714,-739.607],[278.984,-725.703],[281.672,-717.257],
    [288.168,-718.516]]),
  // The two low shutters at 117 occupy the missing west strip of MS 495
  // and OB 472. The three-storey block stops at a steel fence, leaving the
  // small tile roof behind it set back from the pavement.
  roof(-472,9,'b',[0],[[254.294,-751.658],[263.659,-753.53],[261.624,-771.09],[251.401,-769.6]]),
  roof(495,23,'a',[0],[[263.659,-753.53],[275.677,-755.272],[273.648,-773.059],[261.624,-771.09]]),
  roof(3091,8,'h',[0],[[274.843,-762.775],[281.646,-763.513],[281.369,-771.646],[273.836,-771.522]]),
  // North face of JK. On 16927 the projecting wing belongs to number 97.
  // The two orange bays share one public counter. The small door and the
  // red grille at 107 lie under the next roof. Retain the side garage separately.
  roof(10379,6,'h',[0],[[218.328,-744.885],[221.833,-745.55],[220.668,-751.534],[216.838,-750.854]]),
  roof(16927,10,'h',[0],[[221.833,-745.55],[231.117,-747.47],[229.491,-754.959],[229.288,-754.919],
    [227.406,-764.354],[215.653,-760.766],[214.86,-760.593],[216.838,-750.854],
    [220.668,-751.534]]),
  roof(11256,9,'b',[0],[[231.117,-747.47],[242.33,-749.601],[240.78,-757.819],[233.867,-756.244],
    [233.943,-755.847],[229.491,-754.959]]),
  roof(4731,8,'b',[0],[[242.33,-749.601],[248.448,-750.345],[247.084,-758.808],[240.78,-757.819]]),
  // The raised JK verandas. The middle bay projects onto the pavement.
  // The third house turns the corner into Sete de Setembro.
  roof(6722,13,'h',[0],[[208.486,-723.707],[199.783,-721.834],[202.697,-708.294],[201.302,-707.994],
    [201.914,-705.153],[209.778,-706.095],[208.853,-710.392],[211.241,-710.906]]),
  roof(14987,12,'h',[0,2],[[219.981,-730.138],[213.685,-728.783],[214.252,-726.152],[209.962,-725.229],
    [213.133,-710.496],[222.985,-712.617],[222.375,-715.45],[223.109,-715.608]]),
  roof(9570,10,'h',[0,6],[[235.143,-729.289],[224.704,-727.042],[225.142,-725.009],[222.195,-724.375],
    [224.832,-712.12],[236.336,-714.596],[233.743,-726.643],[235.626,-727.048]]),
  // Two glass bays sit between the garage gates and a separate steel
  // shed. Retain the rear edge of MS 7810 and the step beside the tower.
  roof(7810,20,'b',[2],[[177.39,-704.82],[188.35,-706.9],[184.85,-723.16],[176.67,-721.4],
    [177.83,-715.99],[175.43,-715.48]]),
  // The high double light faces Praça São Geraldo, in line with the shop.
  roof(13407,15,'b',[1,2],[[104.711,-781.488],[97.316,-780.064],[98.434,-774.26],[105.829,-775.684]]),
  // Twin bays face the square. The long wall turns down Rua Uberaba
  // between the curb and the annex behind the sanctuary.
  roof(16663,11,'b',[2,3],[[96.65,-783.99],[127.57,-787.58],[126.57,-796.18],[95.65,-792.59]]),
  // The hipped roof turns the corner from the pet shop into house 134.
  // Keep the little rear extension below it and leave the side gate clear.
  roof(1214,10,'h',[1,2],[[35.93,-806.21],[27.06,-805.16],[27.63,-793.62],[36.49,-794.66]]),
  roof(-9118,7,'h',[],[[30.6,-805.62],[38.99,-806.64],[38.67,-812.54],[30.25,-812.47]]),
  // Step back the right wing at the Núcleo de Medicina behind its lawn.
  roof(214,16,'b',[3,5],[[52.68,-800.93],[49.31,-822.8],[39.49,-821.31],[42.44,-798.35],
    [46.71,-798.85],[46.55,-800.22]]),
  // The Casa dos Idosos fronts a small fenced terrace.
  roof(11836,16,'b',[0],[[56.77,-798.98],[69.63,-800.49],[68.43,-810.09],[54.59,-809.67]]),
  // The deep navy balcony projects over the sales floor entrance at 49.
  roof(5619,16,'b',[1],[[66.68,-823.58],[70.32,-800.53],[84.4,-802.19],[79.65,-825.5]]),
  // On Uberaba the shop ends at the low red court wall. Keep the rear
  // outline, leave the side gate clear and close off the veranda to its east.
  roof(740,8,'b',[4],[[92.57,-819.89],[85.78,-819.84],[85.77,-809.75],[85.16,-807.36],
    [85.93,-800.82],[94.61,-801.83],[93.59,-810.52],[92.64,-810.61]]),
  // South sidewalk of Joaquim Felício. Retain
  // the cream three-storey block under one roof from the butcher to 405.
  // Keep the tiny shutter and the two-storey drop before Chalé Centro.
  roof(14683,25,'b',[0,1,2,3,4],[[139.61,-181.97],[140.06,-191.12],[137.65,-193.47],
    [130.21,-193.4],[111.56,-193.22],[109.89,-193.2],[109.97,-181.51],[125.82,-181.64]]),
  roof(-5249,9,'b',[0],[[109.89,-193.2],[105.82,-193.16],[105.98,-180.94],[109.97,-181.51]]),
  roof(10040,21,'b',[0,1],[[105.82,-193.16],[103.03,-193.13],[94.28,-193.04],
    [94.11,-185.4],[97.07,-185.44],[97.19,-176.63],[94.71,-176.59],[94.8,-171.25],
    [106.16,-171.42],[105.98,-180.94]]),
  roof(-10189,11,'b',[0,1],[[135.19,-170.71],[135.69,-172.04],[138.85,-179.93],[139.61,-181.97],[125.82,-181.64],
    [109.97,-181.51],[109.92,-176.18],[116.12,-173.7],[117.65,-177.62],[128.43,-173.42]]),
  // Cabocla's long band continues across the first bay below the
  // cream floor. A separate metal gate separates H Fashion and BSW.
  roof(14017,16,'b',[0,1,2,6,10],[[94.28,-193.04],[89.95,-193],[85.19,-192.95],
    [82.66,-192.93],[82.74,-184.31],[77.52,-184.25],[77.41,-192.88],
    [67.55,-192.78],[67.99,-174.47],[60.92,-174.3],[61.57,-147.22],
    [95.22,-147.57],[94.51,-177.07],[96.77,-177.13],[96.58,-185],[93.63,-184.93],[94.11,-185.4]]),
  roof(-12339,12,'b',[0],[[82.66,-192.93],[77.41,-192.88],[77.52,-184.25],[82.74,-184.31]]),
  // One 90 m outline (2143) fused Avenida Dom Pedro II to the shops
  // on Joaquim Felício. Use the second survey's corner roof, restored
  // to the building line, and keep the neighbouring low roofs separate.
  roof(-28042,39,'b',[0,1,2,3,4,5,6,7,8,9,10,11,12],[[104.92,-211.49],[109.22,-211.53],[113.79,-211.58],[117.74,-211.62],[121.31,-211.65],
    [124.98,-211.69],[128.74,-211.73],[136.45,-211.81],[140.34,-216.76],[135.05,-224.1],
    [133,-226.95],[130.8,-229.99],[128.65,-232.98],[126.52,-235.93],[111.74,-225.31],
    [104.92,-223.58]]),
  roof(2143,19,'b',[2,19,21],[[104.92,-223.58],[111.74,-225.31],[126.52,-235.93],[112.75,-250.25],[107.25,-246.33],
    [106.32,-246.33],[94.01,-236.84],[98.3,-236.95],[85.06,-227.51],[77.83,-227.52],
    [77.84,-239.67],[77.27,-240.45],[60.4,-240.47],[54.1,-235.98],[51.93,-235.98],
    [51.93,-231.45],[55.76,-226.14],[55.76,-219.73],[51.63,-216.79],[51.62,-209.53],
    [94.74,-209.96],[94.74,-211.39],[104.92,-211.49]]),
  // A thin return on 13715 blocked the forecourt. The other roof survey
  // (-5177) also sets the long blank wall farther back from the avenue.
  roof(13715,15,'b',[4,0,1],[[128.46,-635.78],[127.73,-660.79],[117.13,-660.54],
    [118.02,-622.6],[138.7,-623.06],[138.24,-636.27]]),
  // The drive into the gallery lies between -22460 and -22893. Keep
  // the small corner unit on 3381 and the glass shop on the south side.
  roof(3381,10,'b',[0],[[139.74,-619.29],[139.39,-622.75],[135.59,-622.31],[136,-618.88]]),
  roof(9291,12,'b',[1],[[121.72,-609.24],[139.3,-610.82],[138.83,-616.31],[121.89,-614.68]]),
  // Only the forward half of Open Buildings 25867 is missing. The rear
  // detection (2805) should stay separate and the alley must stay open.
  roof(-25867,10,'h',[0],[[140.3,-601.3],[139.34,-610.68],[127.1,-609.57],[127.1,-600.15]]),
  // -1207, -25408 and -5632 preserve the width of the west footway.
  roof(9211,11,'b',[5],[[129.79,-582.71],[121.14,-582.43],[121.4,-574.39],[134.57,-574.81],
    [134.49,-577.52],[140.81,-577.77],[139.3,-599.26],[129.29,-598.16]]),
  roof(16298,13,'b',[3,4],[[124.03,-573.15],[123.91,-570.34],[97.55,-571.4],[97.22,-564.57],
    [140.35,-563.18],[140.64,-576.81],[136.91,-577.03],[136.73,-572.63]]),
  // The sliver assigned to the three-storey block is part of the
  // much lower, tiled porch on -24803, facing the yellow veranda.
  roof(10853,13,'h',[2],[[178.2,-590.45],[177.27,-600.21],[161.11,-599.12],[161.61,-588.09]]),
  roof(14387,24,'b',[2],[[183.83,-576.55],[183.41,-588.68],[159.14,-587.13],[159.53,-575.62]]),
  // White twin windows, then a full-height gap for the arched drive.
  // Only the street end of 6325 is absent from the long Canabrava roof.
  roof(-14169,11,'b',[0],[[159.61,-575.45],[159.75,-570.71],[166.85,-570.94],[166.65,-575.63]]),
  roof(-6325,10,'b',[0],[[159.93,-567.43],[160.18,-560.63],[162.94,-560.39],[163.28,-567.45]]),
  // The white return and the terrace above the grocer are separate.
  // Keep the corner clipped, with the short ground-floor shutter on
  // Dom Pedro II and the two blue-shaded bays on Fleury.
  roof(9487,15,'b',[4,6],[[119.5,-551.41],[119.9,-536.64],[132.91,-537.08],[132.76,-542.19],
    [141.42,-542.69],[140.92,-550.83],[139.35,-552.18]]),
  roof(-19907,21,'market',[0],[[141.98,-535.98],[141.46,-542.58],[132.83,-542.09],[133.13,-535.91]]),
  // The projecting balconies end before the side gate. Row 16247
  // describes the lower service roof between the shops and the OAB.
  roof(-27771,17,'b',[3],[[142.18,-532.96],[133.29,-532.48],[133.77,-521.67],[143.04,-522.05]]),
  roof(949,18,'b',[1],[[111.11,-513.37],[137.06,-518.16],[136.84,-521.64],
    [133.47,-521.5],[133.22,-525.96],[109.91,-523.35]]),
  // The second survey (-12214 and -15231) leaves two deep forecourts.
  // Align the short returns on the back roofs at 950 and 9850.
  roof(11169,14,'b',[3],[[138.71,-517.83],[115.92,-513.46],[115.98,-496.87],[140.06,-500.88]]),
  roof(15470,23,'b',[1],[[136.15,-483.56],[138.55,-485.38],[137.36,-500.28],[127.36,-496.4],
    [127.43,-494.16],[120.08,-493.93],[120.37,-484.76],[136.05,-485.15]]),
  // The red-brick market is south of the dental yard. Retain the
  // street end of -8342 only. 5356 and 9850 cover the rear.
  roof(-8342,26,'market',[0],[[146.16,-474.46],[145.31,-485.39],[138.62,-484.92],
    [136.29,-483.34],[127.83,-482.84],[127.97,-473.37]]),
  // Open Buildings 13142 joins the corner bar to the lower shutters.
  // Separate their tiled roofs, keeping the Canabrava service wing.
  roof(-13142,11,'h',[0,3],[[159.27,-551.79],[159.838,-545.32],[176.89,-546.14],[176.798,-550.64]]),
  roof(8073,11,'b',[],[[177,-546.55],[177.2,-538.7],[184.39,-538.81],[184.5,-534.14],
    [206.2,-534.4],[206.1,-543.71],[186.42,-543.43],[186.31,-550.01],[176.85,-550.62]]),
  roof(13404,10,'h',[0],[[159.88,-545.24],[160.37,-539.09],[176.6,-539.39],[176.51,-545.91]]),
  // The low rose-coloured units line up with 13404. They do not sit
  // behind a parking court. Preserve the gap to the back wing of 4813.
  roof(15894,12,'h',[0],[[160.38,-539.02],[161.63,-522.64],[173.81,-523.76],[173.48,-538.73]]),
  // The long 3738 ring hides four separate frontages. Split it at the
  // roof breaks in -22175, -17528 and -4215, keeping the rear returns.
  roof(-22175,14,'b',[0],[[161.65,-522.53],[162.47,-511.88],[195.01,-513.27],
    [194.18,-522.49],[174.18,-523.61]]),
  roof(3738,14,'b',[0],[[162.49,-511.79],[162.95,-505.83],[186.98,-507.28],
    [187.48,-502.19],[196.21,-503.01],[195.03,-513.18]]),
  roof(-17528,10,'b',[0],[[162.96,-505.75],[163.48,-498.63],[183.28,-499.67],
    [183.44,-497.63],[187.74,-498.06],[186.88,-507.2]]),
  roof(-4215,10,'b',[0],[[163.49,-498.53],[164.86,-480.61],[184.99,-481.01],[183.17,-499.56]]),
  // Two low strips between 699 and Beco Manuel Rocha. The rear of
  // -29379 meets 10127 and gives the shops a shared service wing.
  // Each shared roof retains one footprint and several separate doors.
  roof(-7344,9,'b',[0],[[146.89,-464.97],[146.17,-474.36],[128.06,-473.28],[128.37,-463.61]]),
  roof(-1441,9,'b',[0],[[147.91,-452.06],[146.90,-464.88],[141.86,-464.5],[142.77,-451.78]]),
  roof(-29379,8,'h',[],[[142.68,-451.78],[141.89,-462.24],[127.96,-461.43],[128.26,-450.98]]),
  // Ágata at 261. The white façade extends across the dark wings to
  // the garage of 225, opposite the lane. Compare -23055 and -13992.
  roof(12278,39,'a',[0],[[82.69,-445.87],[76.03,-462.33],[73.61,-462.03],
    [44.46,-454.73],[45.54,-450.61],[40.61,-449.25],[41.81,-444.59],[46.74,-436.63]]),
  roof(12858,12,'w',[0],[[86.01,-435.57],[82.77,-445.68],[69.96,-442.49],[72.79,-431.85]]),
  // Roof -9285 and the tiled units on -23834 face a narrow footpath
  // from the west. The old 10220 corner projected into its centre.
  roof(-9285,9,'h',[0,1],[[90.23,-458.66],[93.94,-448.56],[102.68,-449.08],[101.88,-460.19]]),
  roof(10220,9,'h',[0],[[102.77,-449.09],[118.12,-450.23],[116.72,-462.36],[101.97,-460.21]]),
  // No shops on the veranda opposite Bom Paladar.
  roof(5889,12,'h',[0],[[168.39,-479.69],[169.57,-464.51],[183.17,-464.75],[182.95,-473.47],
    [188.6,-473.61],[188.47,-478.67]]),
  // Open Buildings -562 and -19926 place the façades behind the east
  // sidewalk. The south half of the first yard is walled, not a shop.
  roof(2802,10,'h',[0],[[173.76,-463.07],[174.92,-447.45],[183.56,-448.12],[183.78,-464.01]]),
  roof(1209,11,'h',[0],[[174.87,-444.61],[175.57,-434.58],[182.48,-434.83],
    [198.29,-435.07],[198.08,-445.19],[189.19,-444.96],[189.12,-445.69]]),
  // The upper storeys over 662 and 650 project beyond the two shops.
  // Join the front end of 11921 to its long wing (compare -23295).
  roof(11921,24,'b',[0],[[169.32,-434.13],[170.146,-423.627],[172.76,-423.81],[172.96,-420.261],
    [197.47,-421.812],[206.15,-423.139],[205.67,-431.291],[182.91,-432.15],[182.69,-434.628]]),
  // -831 includes the north half of the chalet which the smaller
  // outline omits. The ridgeline runs back from the avenue.
  roof(16928,21,'h',[0],[[179.37,-418.19],[180.45,-403.98],[189.28,-404.28],
    [199.73,-404.91],[199.26,-418.81],[195.43,-418.74]]),
  // Rows -3950 and -22250 span a single gated house beside the hotel.
  // Set back the main wall under the long, tiled four-bay veranda.
  roof(13406,16,'h',[0],[[145.21,-397.454],[144.38,-414.195],[136.14,-413.794],
    [136.34,-409.979],[127.416,-409.519],[127.99,-397.05]]),
  // The curtain wall spans the join of -4546 and -6752. Preserve
  // the tall blue wings and clip the two glazed ends toward the square.
  roof(7353,29,'b',[1,2,3],[[178.604,-399.891],[178.19,-392.256],[181.36,-389.566],
    [205.63,-387.479],[209.17,-389.391],[214.86,-388.829],[215.232,-396.237],
    [205.014,-396.882],[183.25,-398.159],[183.316,-399.555]]),
  // The corner on Sete de Setembro has two separate shopfronts under
  // one roof. The shorter edge at the south end opens onto the square.
  roof(845,9,'b',[0,1],[[215.058,-387.759],[221.224,-387.263],[222.362,-400.53],
    [216.034,-400.948],[215.45,-396.25]]),
  // -13261 and 8358 both square off the yellow building. Cut back
  // that one corner for the main door between the two blue piers.
  roof(8358,16,'b',[0,1,2],[[234.645,-398.13],[233.91,-386.668],[236.722,-383.688],
    [248.859,-383.256],[249.15,-391.112],[255.084,-390.891],[255.33,-397.343]]),
  // Behind the forecourt, the recess between -12769 and 17861
  // is the edge of the service wing. The wash projects towards Barata.
  roof(-12769,14,'b',[0,2,3],[[263.733,-365.113],[259.159,-365.507],[259.169,-365.129],
    [255.196,-365.422],[251.667,-365.68],[251.331,-359.629],[263.822,-359.269]]),
  // One low veranda and the taller rear wing at 570. Restore the
  // angled setback and leave a driveway before the next block.
  roof(3636,10,'h',[0],[[231.86,-359.43],[228.18,-350.19],[232.48,-348.50],[236.16,-357.74]]),
  roof(10212,14,'h',[0],[[236.33,-356.57],[232.81,-344.67],[248.07,-340.21],
    [250.44,-348.24],[244.3,-350.03],[245.45,-353.91]]),
  // A single high roof at 9388 joined the fanlight at 568, the
  // balconies at 548 and two low shops. Follow the cross walls in
  // -28431 and -28526, keeping the stepped rear outline of 9388.
  roof(-28431,23,'b',[0,1,2],[[222.86,-347.47],[220.02,-340.44],[218.57,-336.84],[215.48,-329.2],
    [231.98,-322.58],[239.42,-340.74]]),
  roof(-28526,31,'b',[0,1,2,3],[[215.48,-329.2],[212.78,-322.26],[210.08,-315.32],[209.42,-313.63],[208.29,-310.71],
    [215.33,-308.462],[224.53,-304.21],[231.98,-322.58]]),
  roof(9388,10,'b',[0,1],[[208.29,-310.71],[206.58,-305.35],[204.61,-299.19],[214.53,-299.29],[214.6,-302.84],
    [218.87,-301.13],[217.95,-298.86],[226.71,-295.35],[227.73,-297.86],[234.39,-295.18],
    [233.57,-293.16],[240.38,-290.43],[242.44,-295.5],[236.85,-297.75],[241.3,-308.72],
    [247.04,-306.42],[250.28,-314.39],[245.9,-316.15],[247.04,-318.96],[248.5,-318.37],
    [255.08,-334.57],[239.42,-340.74],[231.98,-322.58],[224.53,-304.21],[215.33,-308.462]]),
  // -10203 keeps the reception and the next shop parallel with
  // the street. Continue that line to the sloped garage by the fence.
  roof(9390,9,'b',[0,1,2,3],[[204.61,-299.19],[203.115,-295.351],[202.033,-292.467],[200.907,-289.463],
    [199.666,-286.156],[204.95,-284.136],[214.38,-288.08],[214.53,-299.29]]),
  // Keep the state office setback and trim the back corner at 17403. Its
  // north wall faces the service lane, not a second shopfront.
  roof(10381,21,'p',[0],[[203.36,-283.83],[197.32,-268.47],[221.78,-259.51],[227.75,-274.35]]),
  // 17403 included the entire corner. The two retail signs end at
  // the first glass pier. The office wing continues around the bevel
  // onto Sica Pio. The first 7 m of the party wall follow the phone
  // shop. A diagonal here would cut through the display and counter.
  roof(17403,12,'b',[0,1],[[191.965,-267.178],[186.605,-255.874],[185.008,-252.5],
    [191.289,-249.518],[216.189,-242.645],[224.26,-242.07],[228.73,-257.53],[225.41,-258.32],[223.87,-259.05],
    [223.8,-258.79],[219.61,-259.97],[219.39,-259.19]]),
  roof(-6634,31,'b',[0,1,2,3],[[185.008,-252.5],[180.579,-243.15],[182.342,-240.488],
    [214.058,-230.463],[218.944,-228.918],[222.864,-241.971],[216.189,-242.645],[191.289,-249.518]]),
  // The tiled return is the narrow former school (-19569). The two
  // halves of the curved upper storey at 53 share roof 944 / -11107.
  roof(-24407,28,'b',[0],[[218.944,-228.918],[224.003,-227.319],
    [227.25,-241.22],[224.26,-242.07],[222.864,-241.971]]),
  roof(944,25,'b',[0],[[224.003,-227.319],[234.958,-223.855],[239.05,-240.34],
    [228.15,-243.08],[227.25,-241.22]]),
  // The single outline 13400 folds around the courtyard and 3838.
  // The shop at 446 turns a clipped corner. Two different storeys and
  // the narrow entrance at 16 line its return above the service bays.
  roof(-11100,20,'b',[0,1,2,3],[[193.493,-223.96],[176.569,-229.311],[174.861,-228.423],[173.069,-222.756],
    [172.558,-221.138],[190.78,-215.378]]),
  roof(13400,19,'b',[0],[[203.862,-220.682],[193.493,-223.96],[190.78,-215.378],[201.149,-212.1]]),
  roof(-3684,19,'b',[0,1],[[211.733,-218.194],[205.606,-220.131],[203.862,-220.682],[201.149,-212.1],
    [209.02,-209.611]]),
  roof(-19931,28,'b',[0,1,2],[[232.228,-211.712],[223.153,-214.58],[217.328,-216.425],[211.733,-218.194],
    [209.02,-209.611],[212.415,-208.538],[210.251,-201.701],[209.11,-198.091],
    [205.25,-199.3],[198.9,-179.17],[193.35,-180.9],[195.12,-186.53],
    [186.37,-189.26],[184.432,-183.139],[215.46,-169.32],[218.82,-177.3],
    [220.81,-175.61]]),
  roof(-22658,11,'b',[0],[[172.558,-221.138],[169.205,-210.531],[189.637,-204.072],[190.828,-207.841],
    [210.251,-201.701],[212.415,-208.538],[209.02,-209.611],[201.149,-212.1],
    [190.78,-215.378]]),
  roof(-22504,16,'b',[0,1,2],[[169.205,-210.531],[165.391,-198.469],[163.451,-192.332],[162.715,-190.004],
    [184.432,-183.139],[186.37,-189.26],[190.09,-201.69],[189.016,-202.108],
    [189.637,-204.072]]),
  roof(-19436,15,'b',[0,1],[[162.715,-190.004],[158.673,-177.217],[154.34,-164.85],[213.742,-146.452],
    [223.27,-174.84],[220.81,-175.61],[218.82,-177.3],[215.46,-169.32],
    [184.432,-183.139]]),
  // The north and east arms of 16932 wrapped around another roof.
  // Retain the notch for 8075, split the two neighbours at their
  // changes in parapet and cut back the corner for the dining room.
  roof(16932,24,'b',[0,1,2],[[150.34,-358.612],[150.672,-365.053],[148.398,-367.333],
    [128.126,-367.797],[127.906,-356.63],[136.75,-356.43],[136.797,-358.899]]),
  roof(-19102,23,'b',[0,1,2,3,4],[[149.45,-340.12],[149.761,-346.238],
    [149.829,-347.614],[150.075,-352.688],[150.267,-356.861],[150.34,-358.612],
    [136.797,-358.899],[136.75,-356.43],[136.39,-340.41]]),
  roof(-15806,23,'b',[0,1],[[128.126,-367.797],[109.02,-368.19],[108.67,-352.67],
    [110.07,-342.96],[123.15,-342.68],[123.47,-356.73],[127.906,-356.63]]),
  // The lime frontage is a separate two-storey building filling
  // the six-metre gap before the bank. Clear the rear roof at 2903.
  roof(-4475,16,'b',[0],[[149.068,-332.625],[149.439,-340.012],
    [126.198,-340.576],[126.121,-333.589]]),
  // MS 17789 and Open Buildings 16655. The municipal door shares
  // a single continuous upper storey with the bank at number 541.
  roof(17789,16,'b',[0,1],[[148.257,-316.07],[148.632,-323.603],[149.07,-332.432],
    [123.84,-333.03],[123.55,-322.17],[129.65,-322.01],[129.5,-316.57]]),
  // Close the sub-metre gap to the bank at the NE corner. Five openings
  // under its shared canopy have very different widths and depths.
  roof(15262,17,'b',[0,1,2,3,4],[[147.44,-299.74],[147.507,-301.08],
    [147.7395,-305.73],[147.8585,-308.11],[148.08,-312.54],[148.25,-315.962],
    [135.97,-315.91],[135.84,-313.11],[114.67,-314.09],[114.57,-311.92],[116.12,-301.19]]),
  // The clipped roof at 507 lost both end bays. The complete Open
  // Buildings row 26621 spans about 14.3 m. Retain the narrow lane
  // to the Prefeitura, the step back from the arcade and roof 12684.
  roof(-26621,22,'b',[0],[[144.56,-285.16],[145.51,-299.73],
    [133.48,-300.19],[133.06,-287.17],[132.4,-287.2],[132.38,-286.02]])
]

// Discard derived edge annotations only where the polygon has changed.
// Re-index by the new centroids so the streaming boundary is identical
// for the detailed mesh, the skyline and the collision map.
export function avenuePlan(source:Blocks):Blocks{
  const cells={...source.cells},hips={...source.hips},fronts={...source.fronts}
  const homes={...source.homes},exposed={...source.exposed}
  const changed=new Set(avenueRoofs.map(row=>row[2]))
  for(const [key,rows] of Object.entries(cells)){
    if(rows.some(r=>changed.has(r[2])))cells[key]=rows.filter(r=>!changed.has(r[2]))
  }
  for(const row of avenueRoofs){
    const [x,z,id]=row,key=Math.floor(x/12800)+':'+Math.floor(z/12800)
    cells[key]=[...cells[key]??[],row]
    delete hips[id];delete fronts[id];delete homes[id];delete exposed[id]
  }
  // A satellite crown falls across the Canabrava entrance. The street
  // view instead shows a clear drive. A second crown is replaced by
  // individual trees along the bar. Keep the map and scene consistent.
  const canopy={...source.canopy}
  canopy['1:-5']=canopy['1:-5'].filter(([x,z])=>!(x===157&&z===-569||x===158&&z===-536))
  // The newer street positions place these trunks along the curb.
  canopy['1:-4']=canopy['1:-4'].filter(([x,z])=>!(x===160&&z===-507||x===164&&z===-468||x===169&&z===-440||x===170&&z===-414||x===166&&z===-422))
  return {...source,cells,hips,fronts,homes,exposed,canopy}
}
