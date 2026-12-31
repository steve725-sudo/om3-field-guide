const MANUAL=MANMAP_DATA; // func|sub -> page
const TOC=TOC_DATA;
const GLOSS_PG={'AEL':161,'AF-ON / BBF':114,'AF limiter':128,'Blinkies':383,'Bulb / Live Time':67,'C-AF / S-AF / MF':98,'CP button':86,'ESP':158,'Focus bracket / stack':254,'GND':250,'HDR 3F 2EV':257,'HHHR':243,'Keep Warm Colour':239,'Live ND':247,'MF clutch':148,'Night LV':367,'NR':172,'Peaking':146,'Pro Capture':198,'SCP':88,'SH1 / SH2':188,'SIS':205,'Spot (Sh)':163,'WB shift A / G / M':237};
const LESSONS=[
 {t:'1 · The camera is five cameras',slot:'all',p:[78,80,82,83],
  b:['The mode dial has C1–C5. Each one remembers a whole setup: exposure mode, focus, drive, what the buttons do, and its own four COLOR and four MONO looks.',
     'To save one: set the camera up the way you want it, then MENU › Camera 1 › 1. Basic Settings/Image Quality › Custom Mode › C1–C5 › Assign › Set. Give it a name in the same menu, so the screen shows a word and not only a number.',
     'Save Settings has two choices. Reset is how the camera comes: anything you change while shooting is forgotten when you leave the slot. Hold keeps your changes. Hold is handy while you are still building a slot; go back to Reset once you trust it.',
     'What is not saved in a slot: the job of the Fn lever. That one is the same everywhere on the camera.']},
 {t:'2 · Exposure: A, S or M, and which dial does what',slot:'all',p:[57,60,62,64,151,168],
  b:['A: you pick the aperture, the camera picks the shutter speed. Good for most pictures, because aperture decides how much is sharp. S: you pick the shutter speed, the camera picks the aperture. Use it when movement is the point: freezing a bird, blurring a crowd. M: you pick both. Use it when the light is steady and you want every frame the same, like night on something solid.',
     'As the camera comes, the rear dial always changes the thing you chose: aperture in A, shutter speed in S and M. The front dial makes the picture brighter or darker (exposure compensation) in A and S, and sets the aperture in M.',
     'A with Auto ISO is a relaxed way to shoot, and it is how many Fuji X100 owners work: pick the aperture and let the camera do the rest. Set ISO to Auto, then MENU › Camera 1 › 3. ISO/Noise Reduction › ISO-A Lowest S/S. That is the shutter speed where the camera starts raising ISO. Start at 1/250 for people walking, 1/125 for slower scenes. If ISO reaches its upper limit, the shutter will still go slower.',
     'Your slots: C1 and C4 are A, C2 and C3 are S, C5 is M. The plain A on the dial is there for everyday shooting.',
     'Use the histogram, not only the picture. If it is piled against the right edge, bright areas have lost detail: turn the front dial down a little.']},
 {t:'3 · Focus: the half-press and the AF-ON button',slot:'all',p:[98,103,113,114],
  b:['As the camera comes, a half-press focuses, and so does the AF-ON button by your thumb. Use whichever feels natural; you do not have to change anything.',
     'S-AF focuses once and stops: things that stay still. C-AF keeps refocusing for as long as you hold: things that move. MF is by hand.',
     'The arrow pad moves the focus target around the frame. While you are choosing, hold OK to send it back to the centre. A small target means you decide what is sharp.',
     'Back-button focus is optional. In MENU › AF › 1. AF › AF by half-pressing, set S-AF to No. Then only AF-ON focuses, so you can focus once, recompose and take several pictures without the camera refocusing. Try it in one slot first. It feels wrong for a week.',
     'With the 12-40 PRO you can also pull the focus ring towards you to go straight to manual focus. The 20mm, 45mm, 60mm and 75mm do not have that ring.']},
 {t:'4 · Moving subjects: detection, AF limiter and Pro Capture',slot:'bif',p:[118,128,188,190,198],
  b:['Subject Detection has six choices: people, motorsports, airplanes, trains, birds, and dogs & cats. Pick the one you are about to photograph. For other animals, try dogs & cats and see if a frame appears.',
     'Use a large AF target with it. The camera needs to see the subject inside the target before it can lock on.',
     'The AF Limiter tells the camera to ignore distances outside a range, so it does not hunt when a branch gets in the way. You can store three ranges.',
     'Pro Capture starts keeping frames while you half-press, and saves them when you press fully. It catches the take-off you would have missed. Use the plain ProCap setting: up to 20 frames a second, with focus following. The faster SH2 version only works with certain lenses.',
     'Fast bursts set a floor on shutter speed: SH1 cannot go below 1/15 s, SH2 cannot go below 1/160 s, or 1/640 s at 50 frames a second.']},
 {t:'5 · The control panel, and giving a button a new job',slot:'all',p:[88,103,339,357,360],
  b:['Press OK while shooting and the Super Control Panel opens: one screen with ISO, white balance, focus mode, drive, detection and more. Move with the arrow pad, turn a dial to change the value. It is the quickest way to change almost anything.',
     'You can give most buttons another job: MENU › Gear › 1. Operations › Button Settings. The choice is saved with the slot, so one button can do one thing in C1 and another in C4.',
     'The Fn lever has two positions and comes set to remember two focus setups. Put it at 1 and choose, say, S-AF with a small target. Put it at 2 and choose C-AF with a large one. Now one flick changes between still and moving subjects.',
     'Go slowly. Change one button, use it for a week, then decide on the next. A layout you know beats a clever one you forget.']},
 {t:'6 · Long exposures: Bulb, Time, Live Composite and noise reduction',slot:'astro',p:[67,69,70,172,273],
  b:['In M the slowest shutter is 60 seconds. For longer, turn the mode dial to B, then use the rear dial to choose Bulb, Time or Live Comp.',
     'Bulb stays open while you hold the button. Time starts with one press and stops with the next, so your finger does not shake it. With Live Time switched on you can watch the picture get brighter and stop when it looks right.',
     'Live Composite takes one normal exposure, then only adds light that is new. Traffic trails and stars build up while the buildings stay the same brightness.',
     'Bulb and Time stop by themselves after 8 minutes, as the camera comes. You can change that from 1 to 30 minutes in MENU › Camera 2 › BULB/TIME/COMP Settings.',
     'Noise Reduction takes a second, dark picture as long as the first, and uses it to remove coloured dots. A 30-second shot then takes a minute. On Auto it only happens when the camera is warm. If you want the next shot straight away, turn it off.',
     'All of this needs the camera on something that does not move.']},
 {t:'7 · The Creative Dial: looks, not modes',slot:'street',p:[219,225,224,222,237,239],
  b:['Rotate the Creative Dial to COLOR for the twelve-hue saturation wheel plus a three-point curve; MONO for a colour filter, grain and tone; CRT for hue and vividness; ART for the filters.',
     'Each of COLOR and MONO has four profiles. Edit one in place and it stays edited. Save the camera to a C-slot and that slot keeps its own copy of all four — so C1–C5 plus the plain modes hold 24 colour and 24 mono looks in all.',
     'White balance and the A/M shift are outside the profile. They are what make most recipes work and they only survive inside a saved C-slot.',
     'Keep Warm Colour, on by default, leaves tungsten light warm under Auto WB. Nearly every recipe turns it off.',
     'Shoot RAW+JPEG. The JPEG shows the look; the RAW is unaffected. Keep Warm Colour off. The Looks tab in this app shows the numbers and a preview of each.',
     'There are six places on the mode dial that each keep their own four COLOR and four MONO looks: C1–C5, and P/A/S/M/B together. Use P/A/S/M as a tasting slot for trying new looks; the C slots hold the ones you rely on.',
     'White balance belongs to the dial position, not to a look. All the looks in one slot share it, and there is one custom Kelvin value per slot. So two colour looks in a slot need different WB modes (say Auto and Custom), and you switch WB when you switch look. Mono looks feel it too, more gently: the camera mixes the colour channels after white balance, so a WB shift acts like a weak colour filter. A mono recipe that names a WB shift, like X-Monochrome\'s B2, needs it.']},
 {t:'8 · Focusing by hand: close-ups and stars',slot:'macro',p:[100,115,117,143,145,367],
  b:['Two helpers are in MENU › AF › 7. MF › MF Assist. Magnify zooms in when you turn the focus ring. Peaking draws a coloured line on sharp edges. Peaking is a guide, not proof, so magnify when it matters.',
     'Close up, focusing by hand often works better the other way round: set the distance, then move the camera gently in and out until the eye is sharp.',
     'For stars, choose the Starry Sky AF focus mode and press AF-ON to start it. Wait for the confirmation, then do not touch the focus ring. Accuracy is the better choice on something solid; Speed is for hand-holding.',
     'Night Vision (MENU › Gear › 3. Live View) brightens the screen so you can compose in the dark. The photo itself does not change, so the screen no longer shows you the real exposure. Turn it off again afterwards.',
     'After the first frame, zoom in on it and check. In the dark it is easy to be slightly out.']},
 {t:'9 · The CP button: six computational modes',slot:'all',p:[243,247,250,254,257,259,350],
  b:['Press CP once to bring back the last computational mode you used. Hold CP and turn a dial to pick another; while holding CP the other dial changes that mode\'s setting. Press CP again to switch it off.',
     'High Res Shot: several frames merged into one bigger file, about 80 MP on a tripod or 50 MP handheld. For still scenes: architecture, landscapes, signs. Anything moving smears.',
     'Live ND: a built-in ND filter, ND2 to ND64 (1 to 6 stops), for blurring water, crowds and traffic in daylight. S and M only, ISO 800 or lower.',
     'Live GND: darkens the top of the frame like a graduated filter, 1 to 3 stops, with a soft, medium or hard edge. You can move and turn the line. Works in P, A, S and M, ISO 3200 or lower.',
     'HDR: the camera brackets and merges bright and dark frames. HDR1 looks natural, HDR2 is more painterly. Keep the camera still; the merged result can differ from what the screen showed.',
     'Multiple Exposure: two frames laid over each other in camera.',
     'Focus Stacking: more of the subject sharp than one shot allows. See lesson 10.',
     'Modes do not combine: Focus Stacking, High Res, Live ND, Live GND, HDR and Multiple Exposure each switch the others off.']},
 {t:'10 · Focus stacking and focus bracketing',slot:'macro',p:[254,255,282],
  b:['Up close only a thin slice is sharp, even at f/8. Both features take a burst and move focus a little each frame, but they start differently. Focus Stacking takes shots in front of and behind where you focused, so focus just behind the front edge. Focus BKT starts where you focused and steps away towards infinity, so focus on the nearest part.',
     'Focus Stacking (CP button): the camera merges the frames into one JPEG for you. The result is cropped about 7%, so keep the subject inside the frame on screen. Saved as JPEG whatever your quality setting.',
     'Focus Stacking needs a lens on OM System\'s list. Of yours, the 60mm F2.8 Macro and the 12-40mm F2.8 PRO are on it. The Lumix 20mm, the 45mm and the 75mm are not.',
     'Focus Bracketing (MENU › Camera 2 › Bracketing › Focus BKT): same burst, no merge. Works with any Micro Four Thirds autofocus lens, so all your lenses. Merge on the Mac in Photoshop, Affinity Photo or Helicon Focus. OM Workspace cannot merge them.',
     'Settings: number of shots (stacking 3–15, bracketing up to 999) and focus differential 1–10, the step between frames. Close and small: 8 shots at 3. Deeper subject: more shots or a bigger step.',
     'Start point for the 60mm macro: limiter switch at 0.19–0.4 m, f/4–5.6, 10 shots, differential 2–3. The closer you are, the thinner the sharp slice, so the smaller the step.',
     'Start point for the 12-40: 40 mm, as close as it focuses, f/4–5.6, 8 shots, differential 3, on a tripod or something solid, 2-second self-timer or the phone app.',
     'Electronic shutter, so wind, people and flickering lights spoil it. Do not touch focus or zoom once it starts or it stops.',
     'If the front is soft, focus closer before you shoot. If the back is soft, add shots or raise the differential. If the merge fails, every frame is still saved.',
     'Tokyo ideas: a ramen bowl, gachapon toys in Akihabara, ema plaques and charms at Ueno.']},
 {t:'11 · Loading looks from your computer (OM Workspace)',slot:'all',p:[406,440],
  b:['Every look in this app has a recipe file: open it and tap Download for OM Workspace. Or use Slots › Loaded in camera, which lists every file your plan needs.',
     'Camera: MENU › Monitor/Sound/Connection › USB Settings › USB Mode › MTP (or Select, and choose MTP when you plug in).',
     'OM Workspace › Camera › Load Color/Monochrome Profile › drag the file in. Check the table it shows, press Next, then pick the C slot and the COLOR or MONO number.',
     'One file at a time. Loading replaces only the profile you pick; everything else in that slot stays.',
     'On the Load to screen, untick Latest Setting (it is ticked every time) and tick only the C slot you want. Latest Setting means the camera\'s current settings, so leaving it ticked also changes whatever the dial is on now.',
     'Work slot by slot: load every look for C1, then C2 and so on. Browse with the folder button, pick the file, check the table, Next, untick Latest Setting, tick the slot, choose the COLOR or MONO number, Load, then Continue to load for the next one.',
     'No firmware change, no risk: this is OM System\'s own software and the camera stays stock. About a minute per look, so a full camera (30 looks) takes around half an hour.',
     'White balance does not come across. Set it by hand on the camera for that dial position, and tick it off in Slots › Loaded in camera.',
     'Workspace can be fussy: if a file shows no details, close the window and drag it in again.',
     'When you finish, close Workspace\'s window, switch the camera off, then unplug. In MTP mode there is nothing to eject.']},
 {t:'12 · Two ways to fill the camera with looks',slot:'all',p:[78,83],
  b:['Stock camera, this app plus OM Workspace: every look here is a file you load into a C slot and profile number. Official software, nothing to install on the camera, works on firmware 1.1 as it comes. White balance is set by hand per dial position, and each position holds 4 COLOR and 4 MONO.',
     'Caduceus for OM-3 (androidfanman, open source): unofficial firmware that adds a library of film simulations to the camera, each with its own white balance mode, Kelvin and shift. That solves the shared-WB limit, and switching films is quick.',
     'The trade-off: Caduceus changes the camera\'s firmware. It is a community project, not supported by OM System, and needs care with versions and updates. Try its SD-card build only once you know the stock camera well, and freeze whatever you use a month before a big trip.',
     'They are not either/or: the looks and the slot plan in this app still help with Caduceus, and you can go back to stock looks at any time.',
     'Looks tab › Further reading links the Caduceus films page and the OM Firmware Atlas (xulfr.github.io/om-firmware-atlas), a fan-made map of what is inside the firmware. Read it for fun; stay on the official firmware until you are sure. If you try it, keep your In my camera page as the record of the stock setup.']},
 {t:'13 · C1–C5 and the A / S / M modes',slot:'all',p:[78,80],
  b:['Each C position saves one whole setup, and that includes one exposure mode. C1 is not separate from A or S: C1 is A (or S, or M) plus everything else saved with it. Turning to C1 switches the camera into that mode.',
     'You choose the mode when you save: turn the dial to A, set things up, then MENU › camera tab › 1. Basic Settings/Image Quality › Custom Mode › C1 › Assign › Set.',
     'Inside a C position you shoot as normal for its mode: saved as A, the rear dial sets the aperture and the camera picks the shutter speed; saved as S, the rear dial sets the shutter speed and the camera picks the aperture. In both, the front dial makes the picture brighter or darker.',
     'Changes you make while shooting in a C position are not kept: next time you turn to it, the saved setup comes back. That is the point: C3 is always the same C3. (Unless you set Save Settings to Hold.)',
     'P, A, S, M and B on the dial are the sixth place: they share one set of 4 COLOR and 4 MONO looks and their own white balance.',
     'Suggested modes: C1 landscape A (depth of field) · C2 birds S around 1/2000 (motion) · C3 street S (motion, and Live ND works there) · C4 macro A at f/4–5.6 · C5 night M (steady light). Everyday walking around: plain A with Auto ISO. Live Composite, Bulb and Time are on B.',
     'Check a C position\'s mode: turn the dial to it and read the letter at the top left of the screen. Setting white balance and saving a C position keeps the mode it already had.',
     'To change a C position\'s mode (say C3 from A to S): turn the dial to S, then Custom Mode › C3 › Recall (copies C3\'s settings, mode stays S), then C3 › Assign › Set. Turn to C3 and check it shows S and that its looks and white balance are still right; if a look has gone, reload its file with OM Workspace.']},
];

const GENRES=[
 {k:'landscape',c:'C1',n:'Landscape',mode:'A',iso:'ISO 200',start:'f/5.6–8',focus:'S-AF, small target',
  intro:'You choose the aperture, because depth is what matters in a view. The camera picks the shutter speed.',
  key:['f/8–11 when something close and the horizon both matter','Bright sky: CP › Live GND, which works in A','Silky water: turn the dial to S first, then CP › Live ND','Slower than about 1/4 s: rest the camera on something solid']},
 {k:'bif',c:'C2',n:'Birds',mode:'S',iso:'Auto ISO',start:'1/2000 s',focus:'C-AF, bird detection',
  intro:'You choose the shutter speed, because movement is what matters. The camera opens the aperture and raises ISO to keep it.',
  key:['1/1000 s is enough for a perched bird','Bright sky behind: +0.7 to +1 on the front dial','About to take off: Drive › ProCap, half-press and wait','Zoo: change detection to the animal in front of you']},
 {k:'street',c:'C3',n:'Street',mode:'S',iso:'Auto ISO to 6400',start:'1/250 s by day',focus:'S-AF, face and eye',
  intro:'You choose the shutter speed: fast to freeze people, slow to blur them on purpose. For everyday walking around, plain A with Auto ISO works too.',
  key:['Night: 1/60–1/125 s, −0.7 to −1.3 on the front dial','Crowd blur and light trails: CP › Live ND, ISO 200–800','Shrines and quiet bars: silent shutter, and ask first','Find the background, then wait for someone to walk in']},
 {k:'macro',c:'C4',n:'Macro',mode:'A',iso:'Auto ISO to 3200',start:'f/4–5.6',focus:'S-AF, small target',
  intro:'You choose the aperture, because the sharp slice is so thin up close. The 60mm macro lives here.',
  key:['Lens switch at 0.19–0.4 m','1/250 s or faster by hand; if it drops, open the aperture or raise ISO','Still subject: CP › Focus Stacking, 10 shots, differential 2–3','Moving insect: stacking off, rock gently and shoot a burst']},
 {k:'astro',c:'C5',n:'Night',mode:'M',iso:'ISO 200 city, 1600–3200 stars',start:'f/5.6–8, 4 s',focus:'S-AF, or Starry Sky AF',
  intro:'You choose both, because the light is steady and the meter is easily fooled by the dark.',
  key:['Camera on something solid, stabiliser off, 2-second timer','Stars: 9mm at f/1.7–2, 10–15 s, ISO 1600–3200','Trails that build up: turn the dial to B › Live Comp','Change the shutter until the lights keep their colour']},
];
// what the two dials do in each mode, as the camera comes (manual p.57, 60, 62, 64, 68)
const DIALS={
 P:{front:'Exp. comp',rear:'Program shift',note:'The camera chooses aperture and shutter speed. The rear dial swaps to another pair with the same brightness. The front dial makes the picture brighter or darker.'},
 A:{front:'Exp. comp',rear:'Aperture',note:'You choose the aperture on the rear dial and the camera chooses the shutter speed. The front dial makes the picture brighter or darker.'},
 S:{front:'Exp. comp',rear:'Shutter',note:'You choose the shutter speed on the rear dial and the camera chooses the aperture. The front dial makes the picture brighter or darker.'},
 M:{front:'Aperture',rear:'Shutter',note:'You choose both: shutter speed on the rear dial, aperture on the front dial. The meter on the screen only advises you.'},
 B:{front:'Aperture',rear:'Bulb/Time/Comp',note:'The rear dial chooses Bulb, Time or Live Comp. The front dial sets the aperture.'}};
const DNAME={'Exp. comp':'exposure compensation','Aperture':'aperture','Shutter':'shutter speed','Program shift':'program shift','Bulb/Time/Comp':'Bulb, Time or Live Comp'};

// the buttons as the camera comes (manual p.339-340, 88, 360)
const BUTTONS={
 fn:{n:'Fn',all:'Exposure compensation',why:'Hold it and turn a dial to go brighter or darker. In A and S the front dial already does this, so it is a good button to give another job. In M with Auto ISO, this is how you do it.'},
 rec:{n:'Rec (red dot)',all:'Start or stop a movie',why:'If you never film, this is another good one to give a new job.'},
 afon:{n:'AF-ON',all:'Focus with your thumb',why:'Focuses while you hold it. The shutter half-press focuses too, unless you turn that off.'},
 cp:{n:'CP',all:'Computational modes',why:{landscape:'Hold it and turn a dial: Live GND for a bright sky, High Res for a still view.',bif:'Not much use for birds. Make sure everything here is off.',street:'Hold it and turn a dial: Live ND for crowd blur and light trails.',macro:'Hold it and turn a dial: Focus Stacking.',astro:'At full night you need a longer shutter, not Live ND.'}},
 lv:{n:'|O|',all:'Swap between viewfinder and screen',why:'Hold it to turn the automatic swap by the eye sensor on or off.'},
 pad:{n:'Arrow pad',all:'Move the focus target',why:'Press any arrow, then place the target. Hold OK while choosing to go back to the centre.'},
 ok:{n:'OK',all:'Super Control Panel',why:'Most settings on one screen: ISO, white balance, focus, drive, detection.'},
 lever:{n:'Fn lever',all:'Swap between two focus setups',why:'Each position remembers its own focus mode, target size and target place. Try 1 for still subjects and 2 for moving ones. It works the same in every slot.'},
};

// ---- your own button layout, one per slot. Jobs are the ones the stock camera offers (manual p.339-349), in our own words
// [short label, full name, what it does, group, only on these buttons]
const JOBS={
 ev:['± EV','Exposure compensation','Hold it and turn a dial: brighter or darker.','Exposure'],
 iso:['ISO','ISO','Hold it and turn a dial to change ISO.','Exposure'],
 wb:['WB','White balance','Hold it and turn a dial to change the white balance. Handy when you switch looks.','Exposure'],
 owb:['1-touch WB','One-touch white balance','Measures the white balance from a piece of white paper.','Exposure'],
 ael:['AEL','Exposure lock','Press to keep the brightness fixed, press again to let go.','Exposure'],
 flick:['Flicker','Flicker Scan','Helps you find a shutter speed without dark bands under LED lights and screens.','Exposure'],
 hdr:['HDR','HDR','Turns HDR on and off. Hold and turn a dial to choose the strength.','Modes'],
 cp:['CP','Computational modes','Brings back the last mode you used. Hold and turn a dial to choose another.','Modes'],
 hires:['High Res','High Res Shot','Turns High Res on and off. Hold and turn a dial for tripod or handheld.','Modes'],
 lnd:['Live ND','Live ND','Turns Live ND on and off. Hold and turn a dial for the strength. S and M only.','Modes'],
 lgnd:['Live GND','Live GND','Turns the sky filter on. Press again to go between moving the line and shooting.','Modes'],
 stack:['Stacking','Focus Stacking','Turns Focus Stacking on and off. Hold it for the options.','Modes'],
 fbkt:['Focus BKT','Focus bracketing','Turns Focus BKT on and off. Hold it for the options.','Modes'],
 multi:['Multi Exp','Multiple Exposure','Lays two frames over each other.','Modes'],
 aebkt:['AE BKT','Exposure bracketing','Takes a set of brighter and darker frames.','Modes'],
 wbbkt:['WB BKT','White balance bracketing','Saves one shot with several white balances.','Modes'],
 flbkt:['FL BKT','Flash bracketing','Takes a set with different flash strengths.','Modes'],
 isobkt:['ISO BKT','ISO bracketing','Saves one shot at several ISO values.','Modes'],
 artbkt:['ART BKT','Art filter bracketing','Saves one shot with several art filters.','Modes'],
 afon:['AF-ON','Focus with your thumb','Focuses for as long as you hold it.','Focus'],
 target:['Target','Focus target','Choose the size of the focus target with a dial and its place with the arrows.','Focus'],
 home:['Home','Focus target home','Jumps back to the target size and place you saved.','Focus'],
 mf:['AF/MF','Swap auto and manual focus','Press for manual focus, press again to go back.','Focus'],
 premf:['Preset MF','Preset manual focus','Jumps to a focus distance you stored.','Focus'],
 sdet:['Detect','Subject Detection','Turns detection on and off. Hold and turn a dial to choose people, birds and so on.','Focus'],
 ssel:['Pick subject','Subject Selection','Locks on to one subject. Hold and turn a dial to choose which, or which eye.','Focus'],
 limit:['AF Limit','AF Limiter','Turns the distance limiter on and off. Hold and turn a dial for your three ranges.','Focus'],
 peak:['Peaking','Peaking','Draws a coloured line on sharp edges. Good with manual focus.','Focus'],
 mag:['Magnify','Magnify','Press for a frame, press again to zoom in and check focus.','Focus'],
 ring:['Ring lock','Focus ring lock','Stops the focus ring moving by accident.','Focus'],
 prev:['Preview','Aperture preview','Shows how much will be sharp, while you hold it.','View'],
 view:['Screen','Swap viewfinder and screen','Hold it for the automatic swap options.','View'],
 night:['Night LV','Night Vision','Brightens the screen in the dark. The photo does not change.','View'],
 sovf:['S-OVF','Natural-looking viewfinder','Shows the scene more like an optical viewfinder, without your look or exposure.','View'],
 level:['Level','Level gauge','Shows the level in the viewfinder bar. Needs EVF Style 1 or 2.','View'],
 tele:['2x','Digital teleconverter','Zooms in 2x, and out again.','View'],
 mfn:['Multi Fn','Multi Function','Several jobs on one button: tone curve, ISO, white balance, magnify, aspect, peaking. Hold and turn a dial to choose.','Other'],
 is:['IS','Image Stabilizer','Turns the stabiliser off and on. Useful when you put the camera on something solid.','Other'],
 raw:['RAW','Add a RAW file','If you shoot JPEG only, switches to RAW+JPEG.','Other'],
 test:['Test','Test picture','Hold it while you shoot: you see the picture but it is not saved.','Other'],
 key:['Keystone','Keystone compensation','Straightens leaning buildings.','Other'],
 fish:['Fisheye','Fisheye correction','For fisheye lenses.','Other'],
 lens:['Lens info','Lens info','Recalls data you saved for older lenses.','Other'],
 c1:['C1','Recall C1','Jumps to C1, press again to come back.','Other'],c2:['C2','Recall C2','Jumps to C2, press again to come back.','Other'],c3:['C3','Recall C3','Jumps to C3, press again to come back.','Other'],c4:['C4','Recall C4','Jumps to C4, press again to come back.','Other'],c5:['C5','Recall C5','Jumps to C5, press again to come back.','Other'],
 rec:['Movie','Start or stop a movie','Starts and stops filming.','Other'],
 drive:['Drive','Drive','Single, burst, self-timer and Pro Capture.','Arrow keys only',['right','down']],
 flash:['Flash','Flash Mode','Flash options.','Arrow keys only',['right','down']],
 ezoom:['E-zoom','Electronic zoom','For power zoom lenses. None of yours is one.','Arrow keys only',['right','down']],
 tlock:['Touch lock','Touch lock','Hold to lock the touch screen, hold again to unlock.','Arrow keys only',['right','down']],
 afstop:['AF Stop','AF Stop','Pauses focusing while you hold it.','Lens button only',['lfn']],
 off:['Off','Off','The button does nothing.','Other'],
};
const PADJOBS={target:['Target','Move the focus target','Any arrow moves the focus target.'],direct:['▲◀▶▼','Direct Function','Each arrow gets its own job: ▲ exposure compensation, ◀ focus target, and you choose ▶ and ▼.']};
const BTNROWS=[['fn','Fn'],['rec','◉'],['lv','|O|'],['cp','CP'],['afon','AF-ON'],['pad','✥'],['right','▶'],['down','▼'],['lfn','L-Fn']];
const BTNNAME={fn:'Fn',rec:'Rec (red dot)',lv:'|O|',cp:'CP',afon:'AF-ON',pad:'arrow pad',right:'▶',down:'▼',lfn:'lens button'};
const FACT={fn:'ev',rec:'rec',lv:'view',cp:'cp',afon:'afon',pad:'target',right:'mf',down:'wb',lfn:'afstop'};
// a starting layout: nearly the same everywhere, so your hands learn one thing
const IDEA={landscape:{rec:'mag'},bif:{rec:'sdet'},street:{rec:'sdet'},macro:{rec:'mag'},astro:{rec:'mag'}};
const ideaFor=g=>({...FACT,fn:'iso',pad:'direct',right:'drive',down:'wb',...IDEA[g]});
const jobOf=(k,id)=>k==='pad'?PADJOBS[id]:JOBS[id];
let BTN={};try{BTN=JSON.parse(localStorage.getItem('om3btns')||'{}')||{}}catch(e){}
GENRES.forEach(g=>{const s=BTN[g.k]||{},o={};Object.keys(FACT).forEach(k=>{const j=jobOf(k,s[k]);o[k]=j&&(!j[4]||j[4].includes(k))?s[k]:FACT[k]});BTN[g.k]=o;});
const saveBtn=()=>{try{localStorage.setItem('om3btns',JSON.stringify(BTN))}catch(e){}};
const btnUsed=(k,g)=>!/right|down/.test(k)||BTN[g].pad==='direct';
const btnChanged=(k,g)=>btnUsed(k,g)&&(BTN[g][k]!==FACT[k]||/right|down/.test(k));
// what a button on the map does for you in this slot
function myJob(k,g){const b=BUTTONS[k];
 if(k==='pad'&&BTN[g].pad==='direct')return ['▲ exposure · ◀ focus target · ▶ '+JOBS[BTN[g].right][1].toLowerCase()+' · ▼ '+JOBS[BTN[g].down][1].toLowerCase(),'Your layout: Direct Function, so each arrow has its own job.'];
 if(FACT[k]&&BTN[g][k]!==FACT[k]){const j=jobOf(k,BTN[g][k]);return [j[1],'Your layout. '+j[2]];}
 return [b.all,typeof b.why==='string'?b.why:b.why[g]];}

const WORKFLOWS={
 landscape:[
  ["Standard landscape", ["Dial to C1. Lens: 9mm or 12-40mm", "ISO 200, f/5.6–8. Use f/8–11 when something close and the horizon both matter", "Put a small AF target about a third of the way into the scene and half-press", "Raise or lower exposure compensation until the sky just keeps its detail", "Handheld is fine down to about 1/4 s if you brace. Slower than that, rest the camera on something solid"]],
  ["Bright sky, dark ground", ["Stay on C1. Hold CP and turn the dial to Live GND; it works in A", "Start with GND4 (2 stops), Medium edge", "Move the line onto the horizon with the arrow pad and tilt it with the front dial", "Rooftops or trees across the skyline: use the Soft edge"]],
  ["Silky water or moving cloud", ["Live ND needs S or M, so turn the dial from C1 to S", "Hold CP and turn the dial to Live ND. Set ISO 200, 800 at most", "Start at 1/2 s with ND64 in daylight, then adjust to taste", "Brace on a railing or wall. More set-ups are in the ND tab"]],
  ["Misty or flat grey day", ["Stay on C1, f/5.6–8. Use f/2.8 for one plant with mist behind it", "Exposure compensation +0.3 to +0.7, because mist comes out dull", "Put something dark and close in front and keep most of the sky out", "Leave Focus Stacking off: the fade is the picture"]],
 ],
 bif:[
  ["Flying past", ["Dial to C2. Lens: 75mm, your longest", "1/2000 s, Auto ISO, C-AF with bird detection", "Start following the bird early and keep moving after you press", "Bright sky behind: exposure compensation +0.7 to +1, so the bird is not a silhouette"]],
  ["Perched, about to take off", ["Stay on C2 and choose Pro Capture in Drive", "Half-press and hold: the camera starts keeping frames", "Press fully when it goes. The frames from just before are saved too"]],
  ["Zoo and pond animals", ["C2 with detection changed to the animal you are watching", "1/500–1/1000 s is enough when they are walking or resting", "Shoot close to the glass or fence, at f/1.8–2.8, so it disappears"]],
 ],
 street:[
  ["Everyday: aperture first", ["Turn the dial to plain A. ISO Auto, ISO-A Lowest S/S 1/250 for people, 1/125 for slower scenes", "Choose the aperture on the rear dial: wide open for one person, f/5.6–8 for a whole street", "Too bright or too dark: turn the front dial", "The camera does the rest. Go to C3 when you want movement frozen or blurred on purpose", "Plain A shares its looks and white balance with P, S and M, so check which look is on"]],
  ["Daytime street", ["Dial to C3. Lens: 20mm, 12-40mm or 45mm", "1/250 s, Auto ISO, face and eye detection on", "Find the background first, then wait for someone to walk into it"]],
  ['Tokyo night — cyberpunk',['Look: Creative Dial COLOR 3 (Tokyo Cyberpunk) + WB Custom 3400K, shift B3 M2. Too blue? Undo the shift first','Exposure: S, or M with Auto ISO 200–6400. Exposure compensation −0.7 to −1.3','Shutter: 1/125–1/250 to freeze walkers, 1/15–1/30 to blur taxis','Aperture wide open: f/1.7 on the 20mm, f/1.8 on the 45mm and 75mm, f/2.8 on the 12-40mm (set in M; S chooses for you)','Focus: S-AF with one small point for still scenes; C-AF with human detection for people, except on the 20mm','Light trails handheld: brace on a railing, 1/2–1 s, ISO 200, f/8–f/11. Live ND works only in S or M and caps ISO at 800 (manual p.249); after dark you may not need it','Rain doubles the neon. Only the 12-40mm and the 60mm macro are sealed: fine in light rain, cover them in heavier. Keep the 20mm, 45mm and 75mm covered','Mist filter: Black Mist, not Gold. 1/4 for a clear glow, 1/8 subtler. The glow cannot be removed later, so take some frames without it','Where: Shibuya Crossing, Akihabara, Ueno alleys, Yasukuni-dori and Kabukicho, Koenji. Ask first in Golden Gai and Omoide Yokocho']],
  ["Crowd blur and light trails", ["Stay on C3: it is saved in S, which Live ND needs", "Hold CP and turn the dial to Live ND. ISO 200–800", "Crowds: 1/2–1 s. Traffic: 4–8 s", "Brace on a railing. More set-ups are in the ND tab"]],
  ["Details across the street", ["C3 with the 75mm, or the 60mm macro with its limiter switch at 0.4 m–∞", "1/250 s handheld", "Signs, lanterns, hands at work: fill the frame with one thing"]],
 ],
 macro:[
  ["Get ready: 60mm macro", ["Dial to C4 and check the screen shows A", "Put on the 60mm F2.8 Macro and set its limiter switch to 0.19–0.4 m", "ISO Auto up to 3200, f/5.6, small AF target", "No macro lens with you? 12-40mm at 40 mm, as close as it focuses"]],
  ["Still subject: Focus Stacking in camera", ["Hold CP and turn the dial to Focus Stacking. Check its icon and the crop frame are on the screen", "Hold CP for the options: 10 shots (5–8 handheld), differential 2–3", "Set f/4–5.6. Handheld, keep 1/250 s or faster", "Focus just behind the front edge, not on the very front: the camera takes shots in front of and behind that point", "Keep the subject inside the crop frame, press once and hold still until it finishes", "Zoom in to check. Front soft: focus nearer. Back soft: more shots, or raise the differential"]],
  ["Moving insect: single shots", ["Focus Stacking off (press CP)", "f/5.6–8, 1/250 s or faster, C4 as normal", "Focus once at the distance you want, then rock gently in and out and shoot a burst as the eye comes sharp", "Keep your shadow off it and move slowly"]],
  ["Life size (1:1)", ["Turn the limiter switch to 1:1; it springs back by itself", "Do not refocus. Move the whole camera until the subject is sharp", "The front of the lens is only about 9 cm away, so watch your shadow", "Rest the camera or your hands on something solid"]],
  ["Deeper than 15 shots: Focus BKT", ["MENU › Focus BKT › On. Start with 20–30 shots, differential 2–3", "This one starts where you focus and steps away, so focus on the nearest point", "Merge the frames on the Mac: steps are in the Focus tab", "Turn Focus BKT off afterwards"]],
 ],
 astro:[
  ["City at night, braced", ["Dial to C5 (M). Camera on something solid, stabiliser off", "ISO 200, f/5.6–8, start at 4 s and adjust the shutter until the lights keep their colour", "Use the 2-second timer so your finger does not shake it"]],
  ["Light trails that build up", ["Live Composite is on the B position, so turn the dial from C5 to B and choose Live Composite", "Compose, press once to set the base frame, press again to start", "Watch it build on the screen and press again to stop"]],
  ["Stars", ["C5 with the 9mm at f/1.7–2, 10–15 s, ISO 1600–3200", "Focus with Starry Sky AF", "Get away from street lights, and take a test frame before you settle in"]],
 ],
};

// ---- state
let genre='landscape', tab='all', q='', onlyDiff=true;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

try{const g=localStorage.getItem('om3genre');if(g&&GENRES.some(x=>x.k===g))genre=g;}catch(e){}

// dial
const dial=$('#dial');
GENRES.forEach(g=>{const b=document.createElement('button');b.innerHTML=`<span class="c">${g.c}</span>${g.n}`;b.onclick=()=>{genre=g.k;try{localStorage.setItem('om3genre',genre)}catch(e){};render();};dial.appendChild(b);});

// tabs
const tabsEl=$('#tabs');
tabsEl.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();showSection(a.dataset.s);});
// C1–C5 buttons: shown only where they do something. On Slots and Settings they jump to that slot's card.
const DIAL_ON=['overview','buttons','workflow','settings','menu'],DIAL_JUMP={planner:'.camslot',guide:'.card.guide'};
function headFor(s){dial.classList.toggle('hide',!DIAL_ON.includes(s)&&!DIAL_JUMP[s]);headSize();}
function headSize(){const h=document.querySelector('header.top');document.documentElement.style.setProperty('--hh',(window.innerWidth<860?h.offsetHeight:0)+'px');}
window.addEventListener('resize',headSize);
window.addEventListener('load',()=>setTimeout(()=>{window.scrollTo({top:0});headSize();},0));
dial.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const sec=document.querySelector('section.on');const sel=sec&&DIAL_JUMP[sec.id];if(!sel)return;
 const i=[...dial.children].indexOf(b),c=sec.querySelectorAll(sel)[sec.id==='guide'?i+1:i];if(c)c.scrollIntoView({block:'start'});});
function showSection(s){document.querySelectorAll('section').forEach(x=>x.classList.toggle('on',x.id===s));tabsEl.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.dataset.s===s));try{history.replaceState(null,'','#'+s)}catch(e){}headFor(s);window.scrollTo({top:0});}

// chips
const TABS=['all','Photo 1','Photo 2','AF','Gear','Wrench'];
const chips=$('#tabchips');
TABS.forEach(t=>{const b=document.createElement('button');b.textContent=t==='all'?'All menus':t;b.onclick=()=>{tab=t;renderRows();};chips.appendChild(b);});
$('#q').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();renderRows();});
$('#onlyDiff').addEventListener('change',e=>{onlyDiff=e.target.checked;renderRows();});

let render=function(){
 const g=GENRES.find(x=>x.k===genre);
 dial.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',GENRES[i].k===genre));
 ['#bGenre','#dGenre'].forEach(s=>$(s).textContent=g.n);
 $('#genreIntro').innerHTML=`<div style="font-size:20px;font-weight:600;letter-spacing:-.01em;margin-bottom:6px">${g.c} <span style="color:var(--dial)">·</span> ${g.n}</div><p>${esc(g.intro)}</p><dl class="kv"><dt>Mode</dt><dd>${g.mode}</dd><dt>ISO</dt><dd>${esc(g.iso)}</dd><dt>Start at</dt><dd>${esc(g.start)}</dd><dt>Focus</dt><dd>${esc(g.focus)}</dd><dt>Rear dial</dt><dd>${esc(DNAME[DIALS[g.mode].rear])}</dd><dt>Front dial</dt><dd>${esc(DNAME[DIALS[g.mode].front])}</dd></dl><ul style="margin:8px 0 0;padding-left:18px;font-size:14.5px">${g.key.map(k=>`<li>${esc(k)}</li>`).join('')}</ul>`;
 // buttons
 $('#btnlist').innerHTML=Object.entries(BUTTONS).map(([k,b])=>{const [l,w]=myJob(k,genre);return `<li><b>${esc(b.n)}</b><div>${esc(l)}<span class="why">${esc(w)}</span></div></li>`}).join('');
 // workflows
 $('#wf').innerHTML=WORKFLOWS[genre].map(([t,steps],i)=>`<details ${i===0?'open':''}><summary>${esc(t)}</summary><div class="body"><ol>${steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div></details>`).join('');
 renderRows();
}

function renderRows(){
 chips.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',TABS[i]===tab));
 const g=GENRES.find(x=>x.k===genre);
 let rows=DATA.filter(r=>tab==='all'||r.tab===tab);
 if(q)rows=rows.filter(r=>[r.section,r.func,r.sub,r.default,r.general,r[genre],r.comment].join(' ').toLowerCase().includes(q));
 if(onlyDiff)rows=rows.filter(r=>{const v=r[genre]||r.general;return v&&v!==r.default;});
 $('#count').textContent=`${rows.length} settings`;
 let html='',sec='';
 rows.forEach(r=>{
  const key=r.tab+' › '+r.section;
  if(key!==sec){sec=key;html+=`<div class="sec">${esc(key)}</div>`;}
  const v=r[genre]||'';const gen=r.general||'';
  const eff=v||gen;
  html+=`<div class="row"><div class="name">${esc(r.func)}${r.sub&&r.sub!==r.func?` <span>› ${esc(r.sub)}</span>`:''}</div>
  <div class="vals">${r.default?`<div>Default<b>${esc(r.default)}</b></div>`:''}${gen&&gen!==r.default?`<div>General A/S/M<b>${esc(gen)}</b></div>`:''}<div class="${eff&&eff!==r.default?'g':''}">${esc(g.c)} ${esc(g.n)}<b>${esc(eff||'as default')}</b></div></div>
  ${r.comment?`<div class="note">${esc(r.comment)}</div>`:''}${MANUAL[r.func+'|'+r.sub]?`<div class="mpg">Manual p.${MANUAL[r.func+'|'+r.sub]}</div>`:''}</div>`;
 });
 $('#rows').innerHTML=html||'<p class="muted">Nothing matches. Try a broader word, or untick the “only differs” box.</p>';
}

// ---- ND calculator
const SHUT=[['1/8000',1/8000],['1/4000',1/4000],['1/2000',1/2000],['1/1000',1/1000],['1/640',1/640],['1/500',1/500],['1/400',1/400],['1/320',1/320],['1/250',1/250],['1/200',1/200],['1/160',1/160],['1/125',1/125],['1/100',1/100],['1/80',1/80],['1/60',1/60],['1/50',1/50],['1/40',1/40],['1/30',1/30],['1/25',1/25],['1/20',1/20],['1/15',1/15],['1/13',1/13],['1/10',1/10],['1/8',1/8],['1/6',1/6],['1/5',1/5],['1/4',1/4],['1/3',1/3],['1/2',1/2],['1/1.3',1/1.3],['1s',1],['1.6s',1.6],['2s',2],['3s',3],['4s',4],['6s',6],['8s',8]];
const TARG=[['1/8 s',1/8],['1/4 s',1/4],['1 s',1],['2 s',2],['5 s',5],['10 s',10],['15 s',15],['30 s',30],['60 s',60],['2 min',120],['3 min',180],['4 min',240],['6 min',360]];
const FILTERS=[3,6,10,15];
const base=$('#base'),target=$('#target');
SHUT.forEach(([l,v])=>base.add(new Option(l,v)));TARG.forEach(([l,v])=>target.add(new Option(l,v)));
base.value=1/640;target.value=120;
function combos(st){ // find filter combos summing within +-0.5 stop
 const out=[];const fs=FILTERS;
 for(let m=1;m<(1<<fs.length);m++){let s=0,n=[];fs.forEach((f,i)=>{if(m>>i&1){s+=f;n.push('ND'+f);}});if(Math.abs(s-st)<=0.6)out.push(n.join(' + ')+(s!==Math.round(st*2)/2&&Math.abs(s-st)>0.2?` (${s} stops)`:''));}
 return out;
}
function nd(){
 const b=+base.value,t=+target.value;const stops=Math.log2(t/b);
 if(stops<=0){$('#ndres').innerHTML='<p>No filter needed — the metered shutter is already as long as the target.</p>';return;}
 const half=Math.round(stops*2)/2;
 const nd=Math.pow(2,stops);
 const ndLabel=nd>=1000?Math.round(nd/1000)+'k':Math.round(nd);
 const c=combos(stops);
 $('#ndres').innerHTML=`<div class="big">${half}<small>stops · ND ${ndLabel}</small></div>
 <p style="margin:8px 0 4px">Filters: ${c.length?c.map(x=>`<span class="pill">${x}</span>`).join(''):'<span class="muted">no clean combination of 3/6/10/15 — change ISO or aperture to shift the base shutter</span>'}</p>
 <p class="muted" style="font-size:13.5px">Or shoot without physical filters: ${stops<=7?`Live ND ${Math.pow(2,Math.min(6,Math.floor(stops)))} covers ${Math.min(6,Math.floor(stops))} stops${stops>6?' (short by '+(half-6)+')':''}.`:'Live ND tops out at ND64 (6 stops), so you need glass here.'}</p>
 <p class="muted" style="font-size:13.5px">15 s test on silent shutter: expect the histogram about ${Math.round(100*15/t)}% of the way across when the full exposure is ${target.options[target.selectedIndex].text}.</p>`;
}
base.onchange=target.onchange=nd;nd();


// ---- look engine (shared by the Looks previews and the simulator)
const PW=240,PH=160;
const LIN=new Float32Array(256).map((_,i)=>Math.pow(i/255,2.2));
const enc=v=>v<=0?0:v>=1?255:Math.pow(v,1/2.2)*255;
function mkCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function rng(seed){let s=seed;return()=>(s=(s*16807)%2147483647)/2147483647;}
function linFromCtx(x,w,h){const d=x.getImageData(0,0,w,h).data;const L=new Float32Array(w*h*3);for(let i=0,j=0;i<d.length;i+=4,j+=3){L[j]=LIN[d[i]];L[j+1]=LIN[d[i+1]];L[j+2]=LIN[d[i+2]];}return L;}
// daylight coast, drawn in a 240x160 design space and scaled
function drawCoast(x){
 const sky=x.createLinearGradient(0,0,0,PH*0.5);sky.addColorStop(0,'#5a8fd8');sky.addColorStop(1,'#bcd4ee');x.fillStyle=sky;x.fillRect(0,0,PW,PH*0.5);
 const g=x.createRadialGradient(PW*0.78,PH*0.14,2,PW*0.78,PH*0.14,38);g.addColorStop(0,'rgba(255,245,210,1)');g.addColorStop(1,'rgba(255,245,210,0)');x.fillStyle=g;x.fillRect(0,0,PW,PH*0.5);
 const sea=x.createLinearGradient(0,PH*0.5,0,PH*0.68);sea.addColorStop(0,'#2f8fa6');sea.addColorStop(1,'#1d6a7e');x.fillStyle=sea;x.fillRect(0,PH*0.5,PW,PH*0.18);
 x.fillStyle='#4f8a3a';x.beginPath();x.moveTo(0,PH*0.62);x.quadraticCurveTo(PW*0.25,PH*0.42,PW*0.55,PH*0.6);x.lineTo(PW*0.55,PH);x.lineTo(0,PH);x.fill();
 x.fillStyle='#2f5e26';x.beginPath();x.moveTo(0,PH*0.75);x.quadraticCurveTo(PW*0.2,PH*0.6,PW*0.4,PH*0.78);x.lineTo(PW*0.4,PH);x.lineTo(0,PH);x.fill();
 x.fillStyle='#d9c293';x.fillRect(PW*0.4,PH*0.68,PW*0.6,PH*0.32);
 x.fillStyle='#b8352a';x.fillRect(PW*0.62,PH*0.56,PW*0.38,PH*0.2);x.fillStyle='#e1a53a';x.fillRect(PW*0.62,PH*0.56,PW*0.1,PH*0.2);
 x.fillStyle='#d9a37e';x.beginPath();x.arc(PW*0.52,PH*0.74,14,0,7);x.fill();x.fillStyle='#b9825f';x.beginPath();x.arc(PW*0.52,PH*0.74,14,0.3,2.3);x.fill();
 x.fillStyle='#3a2a22';x.beginPath();x.arc(PW*0.52,PH*0.66,15,3.3,6.1);x.fill();
 x.fillStyle='#b0498d';x.fillRect(PW*0.46,PH*0.86,28,PH*0.14);
 ['#ffffff','#bdbdbd','#777777','#2a2a2a','#f3d64a','#f08a2e','#d13a3a','#d84f94','#9b4fc9','#4d63d1','#3aaac5','#7bc36a'].forEach((cc,i)=>{x.fillStyle=cc;x.fillRect(4+i*18,PH-18,16,14)});
}
function coastLin(w,h){const c=mkCanvas(w,h),x=c.getContext('2d');x.scale(w/PW,h/PH);drawCoast(x);return linFromCtx(x,w,h);}
// Tokyo neon street in rain, as linear light with headroom: signs and lamps run brighter than white
const NEON_ROAD=0.64;
function neonLin(w,h,mist){
 const sx=w/320,sy=h/213,R=rng(7);
 const b=mkCanvas(w,h),x=b.getContext('2d');x.scale(sx,sy);
 const sky=x.createLinearGradient(0,0,0,140);sky.addColorStop(0,'#070b1c');sky.addColorStop(1,'#16203f');x.fillStyle=sky;x.fillRect(0,0,320,213);
 const bld=[[0,8,62,128],[60,32,46,104],[214,20,50,116],[262,0,58,136],[110,70,30,66],[180,58,36,78]];
 bld.forEach(([bx,by,bw,bh])=>{x.fillStyle='#12172a';x.fillRect(bx,by,bw,bh);for(let yy=by+5;yy<by+bh-6;yy+=8)for(let xx=bx+4;xx<bx+bw-5;xx+=7){const r=R();if(r<0.28){x.fillStyle=r<0.17?'#d9a35a':'#7e9cc4';x.fillRect(xx,yy,4,4);}}});
 x.fillStyle='#0d1122';x.fillRect(0,136,320,77);
 x.fillStyle='#090b14';x.fillRect(96,122,64,18);x.fillRect(102,114,46,10);
 x.fillStyle='#05060a';x.beginPath();x.ellipse(196,112,6,7,0,0,7);x.fill();x.fillRect(190,118,12,26);x.fillRect(191,144,4,14);x.fillRect(197,144,4,14);
 x.fillStyle='rgba(150,210,235,0.32)';x.beginPath();x.ellipse(196,104,22,9,0,Math.PI,0);x.fill();
 const base=linFromCtx(x,w,h);
 const e=mkCanvas(w,h),y=e.getContext('2d');y.scale(sx,sy);y.fillStyle='#000';y.fillRect(0,0,320,213);
 const signs=[['#ff2a8a',18,22,10,62],['#ff3434',36,40,8,44],['#ffd23a',8,96,40,8],['#22e4ff',222,30,40,9],['#3a66ff',268,14,9,70],['#ff3fd0',226,54,30,7],['#36ff8a',282,94,22,6],['#ff7a2a',64,44,30,7],['#2fd0ff',184,66,26,6]];
 signs.forEach(([c,sx2,sy2,sw,sh])=>{y.fillStyle=c;y.fillRect(sx2,sy2,sw,sh);});
 const lamp=y.createRadialGradient(160,20,0,160,20,14);lamp.addColorStop(0,'#ffcf8a');lamp.addColorStop(1,'rgba(255,170,80,0)');y.fillStyle=lamp;y.fillRect(140,0,40,40);
 y.fillStyle='#fff4dc';y.fillRect(97,128,6,3);y.fillRect(150,128,6,3);y.fillStyle='#ff2a20';y.fillRect(97,123,3,2);
 const em=linFromCtx(y,w,h);
 const N=w*h*3,L=new Float32Array(N),HEAD=1.2;
 for(let i=0;i<N;i++)L[i]=base[i]+em[i]*HEAD;
 // glow: box blur of the emissive layer, stronger with a Black Mist filter
 const glow=boxBlur(em,w,h,Math.max(2,Math.round(5*sx)));const ga=mist?1.6:0.55;
 for(let i=0;i<N;i++)L[i]+=glow[i]*ga;
 // wet road reflects everything above the horizon, rippled and softened
 const yh=Math.round(NEON_ROAD*h*0.995);
 for(let yy=yh;yy<h;yy++){const ys=2*yh-yy;if(ys<0)continue;const fall=0.42*(1-(yy-yh)/(h-yh)*0.6);
  for(let xx=0;xx<w;xx++){const rx=Math.min(w-1,Math.max(0,xx+Math.round(Math.sin(yy*0.9)*2*sx)));let r=0,g=0,bb=0,n=0;
   for(let k=-2;k<=2;k++){const s2=Math.min(yh-1,Math.max(0,ys+k*2));const j=(s2*w+rx)*3;r+=em[j]*HEAD+glow[j];g+=em[j+1]*HEAD+glow[j+1];bb+=em[j+2]*HEAD+glow[j+2];n++;}
   const o=(yy*w+xx)*3;L[o]+=r/n*fall;L[o+1]+=g/n*fall;L[o+2]+=bb/n*fall;}}
 return L;
}
function boxBlur(src,w,h,r){const t=new Float32Array(src.length),o=new Float32Array(src.length);
 for(let y=0;y<h;y++)for(let c=0;c<3;c++){let acc=0;for(let x=-r;x<=r;x++)acc+=src[(y*w+Math.min(w-1,Math.max(0,x)))*3+c];for(let x=0;x<w;x++){t[(y*w+x)*3+c]=acc/(2*r+1);const a=Math.min(w-1,x+r+1),s=Math.max(0,x-r);acc+=src[(y*w+a)*3+c]-src[(y*w+s)*3+c];}}
 for(let x=0;x<w;x++)for(let c=0;c<3;c++){let acc=0;for(let y=-r;y<=r;y++)acc+=t[(Math.min(h-1,Math.max(0,y))*w+x)*3+c];for(let y=0;y<h;y++){o[(y*w+x)*3+c]=acc/(2*r+1);const a=Math.min(h-1,y+r+1),s=Math.max(0,y-r);acc+=t[(a*w+x)*3+c]-t[(s*w+x)*3+c];}}
 return o;}
// your own photo, kept on this device
let USERPHOTO=null;
function photoLin(w){if(!USERPHOTO)return null;const h=Math.round(w*USERPHOTO.naturalHeight/USERPHOTO.naturalWidth);const c=mkCanvas(w,h),x=c.getContext('2d');x.drawImage(USERPHOTO,0,0,w,h);return{L:linFromCtx(x,w,h),h};}
function loadUserPhoto(file,done){if(!file)return;const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const c=mkCanvas(640,Math.round(640*im.naturalHeight/im.naturalWidth));c.getContext('2d').drawImage(im,0,0,c.width,c.height);const url=c.toDataURL('image/jpeg',0.85);try{localStorage.setItem('om3photo',url)}catch(e){}const im2=new Image();im2.onload=()=>{USERPHOTO=im2;done&&done();};im2.src=url;};im.src=fr.result;};fr.readAsDataURL(file);}
try{const u=localStorage.getItem('om3photo');if(u){const im=new Image();im.onload=()=>{USERPHOTO=im;onPhotoReady();};im.src=u;}}catch(e){}
function rgb2hsl(r,g,b){r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b);let h=0,s=0,l=(M+m)/2;if(M!==m){const d=M-m;s=l>0.5?d/(2-M-m):d/(M+m);switch(M){case r:h=(g-b)/d+(g<b?6:0);break;case g:h=(b-r)/d+2;break;default:h=(r-g)/d+4}h*=60}return[h,s,l]}
function hsl2rgb(h,s,l){const C=(1-Math.abs(2*l-1))*s,X=C*(1-Math.abs((h/60)%2-1)),m=l-C/2;let r,g,b;if(h<60){r=C;g=X;b=0}else if(h<120){r=X;g=C;b=0}else if(h<180){r=0;g=C;b=X}else if(h<240){r=0;g=X;b=C}else if(h<300){r=X;g=0;b=C}else{r=C;g=0;b=X}return[(r+m)*255,(g+m)*255,(b+m)*255]}
const SEG=new Uint8Array(360);for(let h=0;h<360;h++){let best=0,bd=999;HUES.forEach((H,i)=>{let d=Math.abs(h-H);d=Math.min(d,360-d);if(d<bd){bd=d;best=i}});SEG[h]=best}
function curveLUT(cv,con){
 const [s,m,h]=cv.map(v=>v||0);const lut=new Float32Array(256);
 for(let i=0;i<256;i++){let v=i/255;v=0.5+(v-0.5)*(1+con*0.09);
  const ws=Math.max(0,1-Math.abs(v-0.18)/0.3),wm=Math.max(0,1-Math.abs(v-0.5)/0.35),wh=Math.max(0,1-Math.abs(v-0.85)/0.3);
  v+=(s*ws+m*wm+h*wh)*0.022;lut[i]=Math.min(1,Math.max(0,v))}
 return lut;
}
// WB: recipe shift plus the Kelvin choice. Low Kelvin cools the image; A/B and G/M are the camera's two axes
function parseWB(wb){if(!wb)return[0,0];let A=0,M=0;
 const a=/\bA\s*([+-]?\d+)/i.exec(wb),b=/\bB\s*(\d+)/.exec(wb),m=/\bM\s*([+-]?\d+)/i.exec(wb),g=/\bG\s*([+-]?\d+)/i.exec(wb);
 if(a)A+=+a[1];if(b)A-=+b[1];if(m)M+=+m[1];if(g)M-=+g[1];
 const k=/(\d{4,5})\s*K/i.exec(wb);if(k)A+=Math.max(-6,Math.min(3,(+k[1]-5300)/400));else if(/Sunny/i.test(wb))A+=0;
 return[A,M]}
function prepLook(r){if(!r)return null;const P={r,lut:curveLUT(r.curve,r.con||0),wb:parseWB(r.wb),grain:r.type==='mono'?({Low:6,Medium:11,High:18}[r.grain]||0):0,fw:[0.3,0.59,0.11]};
 const fm=r.type==='mono'?/(\w+)\s*\+(\d)/.exec(r.filter||''):null;
 if(fm){const k=+fm[2]*0.12,n=fm[1].toLowerCase();let fw=P.fw;if(n==='red')fw=[0.3+k*2,0.59-k,0.11-k];else if(n==='blue')fw=[0.3-k,0.59-k,0.11+k*2];else if(n==='cyan')fw=[0.3-k*1.5,0.59+k,0.11+k];else if(n==='yellow'||n==='orange')fw=[0.3+k,0.59+k*0.5,0.11-k*1.5];else if(n==='magenta')fw=[0.3+k,0.59-k*1.5,0.11+k*.5];else if(n==='green')fw=[0.3-k,0.59+k*2,0.11-k];const S=fw[0]+fw[1]+fw[2];P.fw=fw.map(v=>v/S);}
 return P;}
// apply a look to 8-bit RGBA pixels in place
function applyLook(d,P){if(!P)return;const r=P.r,[A,M]=P.wb,lut=P.lut;
 for(let i=0;i<d.length;i+=4){let R=d[i]+A*3.2+M*2.2,G=d[i+1]-M*2.6,B=d[i+2]-A*3.6+M*1.4;
  R=R<0?0:R>255?255:R;G=G<0?0:G>255?255:G;B=B<0?0:B>255?255:B;
  if(r.type==='mono'){let L=R*P.fw[0]+G*P.fw[1]+B*P.fw[2];L=lut[Math.round(Math.min(255,Math.max(0,L)))]*255;if(P.grain)L+=(Math.random()-0.5)*P.grain*2;L=Math.min(255,Math.max(0,L));d[i]=d[i+1]=d[i+2]=L;continue;}
  let [h,s,l]=rgb2hsl(R,G,B);if(s>0.04){const v=r.c[SEG[Math.round(h)%360]];s=Math.min(1,Math.max(0,s*(1+v*0.14)));}
  l=lut[Math.round(l*255)];const o=hsl2rgb(h,s,l);d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2];}}
// ---- Looks tab previews
// ---- sample photos and the big look screen
const PIMG={};
function samplesReady(){Object.keys(PBASE).forEach(k=>delete PBASE[k]);Object.keys(PREV).forEach(k=>delete PREV[k]);}
Object.entries(PHOTOS).forEach(([k,u])=>{const im=new Image();im.onload=()=>{PIMG[k]=im;if(Object.keys(PIMG).length===Object.keys(PHOTOS).length){samplesReady();if(typeof lkReady==='function')lkReady();}};im.src=u;});
const PSCENES=[['temple','Temple'],['cup','Coffee'],['cat','Cat'],['dusk','Dusk'],['neon','Neon street'],['photo','Yours']];
let pscene='temple';try{const s=localStorage.getItem('om3pscene');if(PSCENES.some(x=>x[0]===s))pscene=s}catch(e){}
const PBASE={};
function previewBase(key,w=320){if(key==='photo'&&!USERPHOTO)key='temple';const id=key+w;if(PBASE[id])return PBASE[id];
 let h=Math.round(w*2/3);const im=key==='photo'?USERPHOTO:PIMG[key];
 if(im){if(key==='photo')h=Math.round(w*im.naturalHeight/im.naturalWidth);const c=mkCanvas(w,h),x=c.getContext('2d');x.drawImage(im,0,0,w,h);return PBASE[id]={d:x.getImageData(0,0,w,h).data,w,h};}
 const L=key==='neon'?neonLin(w,h,false):coastLin(w,h),gain=key==='neon'?0.5:1;
 const d=new Uint8ClampedArray(w*h*4);for(let i=0,j=0;j<L.length;i+=4,j+=3){d[i]=enc(L[j]*gain);d[i+1]=enc(L[j+1]*gain);d[i+2]=enc(L[j+2]*gain);d[i+3]=255;}
 return PBASE[id]={d,w,h};}
function drawLook(c,r,key,w,shade){const B=previewBase(key,w);if(c.width!==B.w)c.width=B.w;if(c.height!==B.h)c.height=B.h;const x=c.getContext('2d'),img=x.createImageData(B.w,B.h),d=img.data;d.set(B.d);
 if(r){applyLook(d,prepLook(r));if(shade&&r.shade){const cx=B.w/2,cy=B.h/2,m=cx*cx+cy*cy;for(let y=0,i=0;y<B.h;y++)for(let q=0;q<B.w;q++,i+=4){const f=1+r.shade*0.09*((q-cx)*(q-cx)+(y-cy)*(y-cy))/m;d[i]*=f;d[i+1]*=f;d[i+2]*=f;}}}
 x.putImageData(img,0,0);return c;}
function renderPreview(r,key){return drawLook(mkCanvas(1,1),r,key||pscene,320).toDataURL('image/jpeg',0.82);}
const PREV={};
// previews are drawn only when they come into view
const pvSeen=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const im=e.target;pvSeen.unobserve(im);const [k,sc]=im.dataset.pv.split('|'),id=im.dataset.pv;if(!PREV[id])PREV[id]=renderPreview(RECIPES[+k],sc);im.src=PREV[id];}),{rootMargin:'200px'});
function lazyPv(){document.querySelectorAll('img[data-pv]:not([src])').forEach(i=>pvSeen.observe(i));}

// ---- genre icons (inline SVG, 24 viewBox)
const ICONS={
 landscape:'<path d="M3 18l5-8 4 6 3-4 6 6H3z"/><circle cx="17" cy="7" r="2"/>',
 bif:'<path d="M3 13c4-1 6-5 9-5 3 0 4 3 9 2-2 3-5 4-9 4-3 0-5 2-9-1z"/><path d="M12 8l2-3"/>',
 street:'<rect x="4" y="7" width="7" height="13"/><rect x="13" y="4" width="7" height="16"/><path d="M7 11h1M7 14h1M16 8h1M16 11h1M16 14h1"/>',
 macro:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2"/>',
 astro:'<path d="M12 3l1.8 4.5L18 9l-4.2 1.5L12 15l-1.8-4.5L6 9l4.2-1.5z"/><path d="M5 18l.7 1.5L7 20l-1.3.5L5 22l-.7-1.5L3 20l1.3-.5z"/>',
};
dial.querySelectorAll('button').forEach((b,i)=>{b.innerHTML=`<svg class="ic" viewBox="0 0 24 24">${ICONS[GENRES[i].k]}</svg><span class="c">${GENRES[i].c}</span>${GENRES[i].n}`;});

// ---- dial map
let dmodeSel=null;
const MODEPOS={landscape:[372,76],bif:[388,84],street:[394,98],macro:[388,112],astro:[372,120]};
function renderDials(){
 const g=GENRES.find(x=>x.k===genre);const m=dmodeSel||g.mode;
 document.querySelectorAll('#modeSeg button').forEach(b=>b.classList.toggle('on',b.dataset.dm===m));
 $('#frontLab').textContent=DIALS[m].front;$('#rearLab').textContent=DIALS[m].rear;
 const p=MODEPOS[genre];$('#modeDot').setAttribute('cx',p[0]);$('#modeDot').setAttribute('cy',p[1]);
 $('#leverCard').innerHTML=`<b>${m===g.mode?`${g.c} ${g.n} is saved in ${m}.`:`Mode ${m}.`}</b> ${esc(DIALS[m].note)}`;
}
document.querySelectorAll('#modeSeg button').forEach(b=>b.onclick=()=>{dmodeSel=b.dataset.dm;renderDials();});
const _render=render;render=function(){dmodeSel=null;_render();renderDials();};

// ---- recipes
const SW=(h,v)=>`hsl(${h} ${v===0?10:Math.min(95,55+Math.abs(v)*8)}% ${v<0?62:50}%)`;
// The camera's Color/Vivid ring (manual p.229): twelve corners, yellow at the top, one dot per colour.
// 0 sits about half way out, +5 touches the rim, -5 is the small circle in the middle.
const VR=v=>v>=0?24+v*4.4:24+v*2.9;
const PT=(r,a)=>[50+r*Math.sin(a*Math.PI/180),50-r*Math.cos(a*Math.PI/180)].map(n=>n.toFixed(1)).join(' ');
const HMIX=(i,t)=>{const a=HUES[i%12],b=HUES[(i+1)%12];return (a+(((b-a+540)%360)-180)*t+360)%360;};
const lerpP=(r1,a1,r2,a2,t)=>{const p=PT(r1,a1).split(' ').map(Number),q=PT(r2,a2).split(' ').map(Number);return `${(p[0]+(q[0]-p[0])*t).toFixed(1)} ${(p[1]+(q[1]-p[1])*t).toFixed(1)}`;};
document.body.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><radialGradient id="rgw"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".55" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="rgm" x1="0" x2="1"><stop offset="0" stop-color="#0b0b0b"/><stop offset="1" stop-color="#f4f4f4"/></linearGradient></defs>
<symbol id="ring12" viewBox="0 0 100 100"><path d="M${Array.from({length:12},(_,i)=>PT(47,i*30)).join('L')}Z" fill="#101114" fill-opacity=".72"/>${Array.from({length:12},(_,i)=>[0,1,2,3].map(s=>`<path d="M${lerpP(47.5,i*30,47.5,i*30+30,s/4)}L${lerpP(47.5,i*30,47.5,i*30+30,(s+1.08)/4)}" stroke="hsl(${HMIX(i,(s+.5)/4).toFixed(0)} 88% 55%)" stroke-width="4"/>`).join('')).join('')}</symbol>
<symbol id="ringm" viewBox="0 0 100 100"><path d="M${Array.from({length:12},(_,i)=>PT(47,i*30)).join('L')}Z" fill="#101114" stroke="#8d9097" stroke-width="3"/></symbol></svg>`);
const FHUE={yellow:55,orange:32,red:2,magenta:315,blue:225,cyan:190,green:125};
const fHue=f=>FHUE[((f||'').toLowerCase().match(/yellow-green|yellow|orange|red|magenta|blue|cyan|green/)||[''])[0].replace('yellow-green','green')];
function wheelSVG(r,o={}){const sel=o.sel==null?-1:o.sel;
 if(r.type==='mono'){const h=fHue(r.filter);return `<svg class="wheel" viewBox="0 0 100 100" aria-hidden="true"><use href="#ringm"/><circle cx="50" cy="50" r="32" fill="url(#rgm)"/>${h!=null?`<circle cx="50" cy="50" r="13" fill="hsl(${h} 85% 52%)" stroke="#fff" stroke-width="2"/>`:''}</svg>`;}
 const n=o.big?6:2,c=r.c;let s=`<svg class="wheel" viewBox="${o.nums?'-12 -12 124 124':'0 0 100 100'}" ${o.big?'role="img" aria-label="Colour ring"':'aria-hidden="true"'}><use href="#ring12" width="100" height="100"/>`;
 for(let i=0;i<12;i++){const a=VR(c[i]),b=VR(c[(i+1)%12]);for(let k=0;k<n;k++)s+=`<path d="M50 50L${lerpP(a,i*30,b,i*30+30,k/n)}L${lerpP(a,i*30,b,i*30+30,(k+1)/n)}Z" fill="hsl(${HMIX(i,(k+.5)/n).toFixed(0)} 78% 56%)" stroke="hsl(${HMIX(i,(k+.5)/n).toFixed(0)} 78% 56%)" stroke-width=".4"/>`;}
 s+=`<circle cx="50" cy="50" r="24" fill="url(#rgw)"/>`;
 if(o.big){s+=`<path d="M${Array.from({length:12},(_,i)=>PT(24,i*30)).join('L')}Z" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".5" stroke-dasharray="1.5 1.5"/><circle cx="50" cy="50" r="9.5" fill="none" stroke="#fff" stroke-width=".8"/>`;
  if(sel>=0)s+=`<path d="M${PT(9.5,sel*30)}L${PT(VR(c[sel]),sel*30)}" stroke="#111" stroke-width=".9" stroke-dasharray="2 1.6"/>`;
  c.forEach((v,i)=>{const [x,y]=PT(VR(v),i*30).split(' ');s+=`<circle cx="${x}" cy="${y}" r="${i===sel||sel===99?3:1.7}" fill="hsl(${HUES[i]} 85% ${i===sel?60:52}%)" stroke="${i===sel||sel===99?'#fff':'#111'}" stroke-width="${i===sel||sel===99?1.1:.7}"/>`;
   if(o.nums){const [tx,ty]=PT(56,i*30).split(' ');s+=`<text x="${tx}" y="${(+ty+2.3).toFixed(1)}" text-anchor="middle" font-size="6.5" font-weight="${i===sel?700:500}" fill="var(--${i===sel?'dial':'ink'})">${v>0?'+':''}${v}</text>`;}
   if(o.tap){const [hx,hy]=PT(36,i*30).split(' ');s+=`<path d="M50 50L${PT(50,i*30-15)}L${PT(50,i*30+15)}Z" fill="transparent" data-hue="${i}"/>`;}});}
 else{const pts=c.map((v,i)=>PT(VR(v),i*30)).join('L');s+=`<path d="M${pts}Z" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>`;}
 return s+'</svg>';}
function curveSVG(c,con){const lut=curveLUT(c,con||0),d=Array.from({length:52},(_,i)=>`${i?'L':'M'}${(i/51*100).toFixed(1)} ${(100-lut[i*5]*100).toFixed(1)}`).join('');
 return `<svg class="curve" viewBox="-2 -2 104 104" aria-hidden="true"><path d="M0 0H100V100H0ZM33.3 0V100M66.6 0V100M0 33.3H100M0 66.6H100" fill="none" stroke="currentColor" stroke-opacity=".3"/><path d="M0 100L100 0" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="3 3"/><path d="${d}" fill="none" stroke="var(--bhot,var(--dial))" stroke-width="3" stroke-linejoin="round"/></svg>`;}
// favourites, kept on this device
let FAV=new Set();try{FAV=new Set(JSON.parse(localStorage.getItem('om3fav')||'[]'))}catch(e){}
const favKey=r=>r.n+'|'+r.a;const isFav=r=>FAV.has(favKey(r));
function toggleFav(r){const k=favKey(r);FAV.has(k)?FAV.delete(k):FAV.add(k);try{localStorage.setItem('om3fav',JSON.stringify([...FAV]))}catch(e){}}
let rtype='all',rauth='all';
const rslug=r=>(r.n+' '+r.a).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const rdl=(r,cls,nohint)=>{const nm=(r.n+' - '+r.a).replace(/[^A-Za-z0-9 ._-]/g,'').trim()+'.JPG';const wb=r.wb?r.wb.split('(')[0].trim():'';const btn=`<a class="btn ${cls||''} owsdl" href="recipes/${rslug(r)}.jpg" download="${esc(nm)}">Download for OM Workspace</a>`;if(nohint)return btn;return btn+`<p class="owshint">On a computer, with the camera plugged in by USB (choose <b>MTP</b>): OM Workspace → Camera → Load Color/Monochrome Profile → drop this file in → pick the C slot and ${r.type==='color'?'COLOR':'MONO'} number. ${wb?`It does not copy white balance: set <b>${esc(wb)}</b> by hand.`:'It does not copy white balance.'}${r.partial?' Settings missing from the original post are at 0.':''}</p>`};
// ---- the look on the camera's own screen: tap through it, change it, watch the photo change
const sg=v=>v==null?'—':(v>0?'+':v===0?'±':'')+v;
const LFILT=['None','Yellow','Orange','Red','Magenta','Blue','Cyan','Green','Yellow-green'],GRAINS=['Off','Low','Medium','High'];
const LK={k:0,item:0,sel:0,area:0,all:false,x:50,r:null};
const LITEMS={color:[['vivid','Color<br>Vivid'],['curve',''],['shade',''],['sharp',''],['con','']],mono:[['filter','Color<br>Filter'],['curve',''],['shade',''],['sharp',''],['con',''],['grain','Grain']]};
const LICON={shade:'<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2" fill="currentColor" opacity=".35"/><ellipse cx="12" cy="12" rx="7" ry="4.6" fill="currentColor"/></svg>',sharp:'<b class="rnd">S</b>',con:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>'};
const LNAME={vivid:'Color Vivid',filter:'Color Filter',curve:'Highlight & Shadow',shade:'Shading',sharp:'Sharpness',con:'Contrast',grain:'Film Grain'},AREA=['Shadow','Midtone','Highlight'];
const LTIP={vivid:'Twelve colours, each stronger or weaker. Out to the rim is vivid, in to the middle is nearly grey.',filter:'Lightens its own colour and darkens the opposite one, before the picture turns black and white.',curve:'Shadow, midtone and highlight, each lighter or darker.',shade:'Darkens or lightens the corners.',sharp:'How crisp the edges are. Not shown in this preview.',con:'The gap between light and dark.',grain:'Speckle, like black and white film.'};
function lkCopy(k){const r=RECIPES[k];return {...r,c:r.c?[...r.c]:null,curve:r.curve.map(v=>v||0),shade:r.shade||0,sharp:r.sharp||0,con:r.con||0};}
function openLook(k,go){LK.k=k;LK.r=lkCopy(k);LK.item=0;LK.sel=0;LK.area=0;LK.all=false;LK.sc=NIGHT_LOOKS.includes(RECIPES[k].n)&&pscene!=='photo'?'neon':pscene;renderLook();document.querySelectorAll('#rgrid .recipe').forEach(x=>x.classList.toggle('on',+x.dataset.k===k));if(go)$('#compare').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});}
function lkChanged(){const a=RECIPES[LK.k],b=lkCopy(LK.k),r=LK.r;return ['c','curve','shade','sharp','con','filter','grain'].some(x=>JSON.stringify(b[x])!==JSON.stringify(r[x]));}
let lkRaf=0;
function lkPaint(){if(lkRaf)return;lkRaf=requestAnimationFrame(()=>{lkRaf=0;const a=$('#lkA'),b=$('#lkB'),s=$('#lkS');if(!a)return;drawLook(a,LK.r,LK.sc,640,true);drawLook(b,null,LK.sc,640);s.width=a.width;s.height=a.height;s.getContext('2d').drawImage(a,0,0);});}
function lkSlide(x){LK.x=Math.max(0,Math.min(100,x));const st=$('#lkStage');st.style.setProperty('--x',LK.x+'%');$('#lkH').setAttribute('aria-valuenow',Math.round(LK.x));}
const lkItem=()=>LITEMS[LK.r.type][LK.item][0];
function lkVal(it){const r=LK.r;return it==='vivid'?'':it==='curve'?'':it==='filter'?r.filter:it==='grain'?r.grain:sg(r[it]);}
function lkCam(){const r=LK.r,it=lkItem(),h=HUES[LK.sel];
 const left=`<div class="lkname">${r.type==='color'?'COLOR':'MONO'}${lkChanged()?'*':''}</div>`+LITEMS[r.type].map(([k,l],i)=>`<button data-it="${i}" class="${i===LK.item?'on':''}" aria-label="${LNAME[k]}">${k==='curve'?curveSVG(r.curve,r.con).replace('stroke-width="3"','stroke-width="9" class="cl"'):l?`<span>${l}</span>`:LICON[k]}${['shade','sharp','con'].includes(k)?`<i>${sg(r[k])}</i>`:''}</button>`).join('');
 let mid='';
 if(it==='vivid')mid=`<div class="lkcap">Color ${LK.all?'All':`<i style="background:hsl(${h} 88% 55%)"></i>`}</div>${wheelSVG(r,{big:1,sel:LK.all?99:LK.sel,tap:1})}<div class="lkcap">Vivid ${LK.all?'':sg(r.c[LK.sel])}</div>`;
 else if(it==='curve')mid=`<div class="lkcap">${AREA[LK.area]}</div>${curveSVG(r.curve,r.con)}<div class="lkcap">${r.curve.map((v,i)=>`<em class="${i===LK.area?'on':''}">${sg(v)}</em>`).join('')}</div>`;
 else if(it==='filter')mid=`<div class="lkcap">Color Filter</div>${wheelSVG(r)}<div class="lkcap">${esc(r.filter)}</div>`;
 else if(it==='grain')mid=`<div class="lkcap">Film Grain</div><div class="lksteps">${GRAINS.map(g=>`<em class="${g===r.grain?'on':''}">${g}</em>`).join('')}</div>`;
 else{const m=it==='shade'?5:2;mid=`<div class="lkcap">${LNAME[it]}</div><div class="lkbar">${Array.from({length:2*m+1},(_,i)=>`<em class="${i-m===r[it]?'on':''}${i===m?' z':''}"></em>`).join('')}</div><div class="lkcap">${sg(r[it])}</div>`;}
 $('#lkL').innerHTML=left;$('#lkM').innerHTML=mid;$('#lkM').className='lkmid it-'+it;
 const f=it==='vivid'?['Front dial','Colour',LK.all?'All twelve':CLOCKNAME[LK.sel]]:it==='curve'?['INFO button','Area',AREA[LK.area]]:it==='filter'?['Front dial','Filter',r.filter.replace(/\s*[+]\d/,'')]:null;
 const v=it==='vivid'?(LK.all?'All together':sg(r.c[LK.sel])):it==='curve'?sg(r.curve[LK.area]):it==='filter'?((/\+(\d)/.exec(r.filter)||[])[1]||'—'):lkVal(it);
 const dial=(id,a,b,c)=>`<div class="lkdial"><span>${a} · ${b}</span><div><button data-d="${id}-" aria-label="${b} back">‹</button><b>${esc(String(c))}</b><button data-d="${id}+" aria-label="${b} forward">›</button></div></div>`;
 $('#lkD').innerHTML=(f?dial('f',...f):'')+dial('r',f?'Rear dial':'A dial',it==='vivid'?'Vivid':it==='filter'?'Strength':LNAME[it]===undefined?'':it==='curve'?'Level':LNAME[it],v);
 $('#lkT').innerHTML=esc(LTIP[it]);
 $('#lkBtns').innerHTML=(it==='vivid'?`<button class="btn small" data-a="all">${LK.all?'One colour':'Color All'}</button>`:'')+(lkChanged()?'<button class="btn small" data-a="reset">Reset to the recipe</button>':'');}
function lkTurn(d){const r=LK.r,it=lkItem(),s=d[1]==='+'?1:-1,cl=(v,m)=>Math.max(-m,Math.min(m,v));
 if(d[0]==='f'){if(it==='vivid'){LK.all=false;LK.sel=(LK.sel+s+12)%12;}else if(it==='curve')LK.area=(LK.area+s+3)%3;else if(it==='filter'){let i=(Math.max(0,LFILT.findIndex(x=>r.filter.replace(/\s*\+\d/,'').toLowerCase()===x.toLowerCase()))+s+9)%9;r.filter=i?LFILT[i]+' +'+((/\+(\d)/.exec(r.filter)||[0,2])[1]):'None';}}
 else if(it==='vivid'){if(LK.all)r.c=r.c.map(v=>cl(v+s,5));else r.c[LK.sel]=cl(r.c[LK.sel]+s,5);}
 else if(it==='curve')r.curve[LK.area]=cl(r.curve[LK.area]+s,7);
 else if(it==='filter')r.filter=r.filter.replace(/\+(\d)/,(_,n)=>'+'+Math.max(1,Math.min(3,+n+s)));
 else if(it==='grain')r.grain=GRAINS[Math.max(0,Math.min(3,Math.max(0,GRAINS.indexOf(r.grain))+s))];
 else r[it]=cl(r[it]+s,it==='shade'?5:2);
 lkCam();lkPaint();}
function renderLook(){const el=$('#compare');if(!el)return;const r=RECIPES[LK.k];if(!LK.r)LK.r=lkCopy(LK.k);
 el.innerHTML=`<div class="lkhead"><button class="lknav" data-n="-1" aria-label="Previous look">‹</button><div><h3>${esc(r.n)}</h3><div class="by">${esc(r.a)}</div></div><button class="lknav" data-n="1" aria-label="Next look">›</button></div>
 <div class="lkstage" id="lkStage" style="--x:${LK.x}%"><canvas id="lkB"></canvas><canvas id="lkA"></canvas><span class="lkt l">Before</span><span class="lkt r">After</span><div class="lkhandle" id="lkH" tabindex="0" role="slider" aria-label="Slide to compare before and after" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${LK.x}"></div></div>
 <div class="lkscenes">${PSCENES.map(([k,n])=>k==='photo'?`<label class="${LK.sc==='photo'?'on':''}" tabindex="0">${USERPHOTO?'Yours':'+ Your photo'}<input type="file" accept="image/*" id="cmpFile"></label>${USERPHOTO&&LK.sc!=='photo'?'<button data-sc="photo">Show yours</button>':''}`:`<button data-sc="${k}" class="${k===LK.sc?'on':''}">${n}</button>`).join('')}</div>
 <p class="lkmood">${esc(r.mood)}</p>
 <div class="lkcam"><canvas id="lkS"></canvas><div class="lkleft" id="lkL"></div><div class="lkmid" id="lkM"></div></div>
 <div class="lkdials" id="lkD"></div><p class="lktip" id="lkT"></p><div class="lkbtns" id="lkBtns"></div>
 <dl class="lkfacts"><div><dt>Start from</dt><dd>${esc(r.base)}</dd></div>${r.wb?`<div><dt>White balance, set by hand</dt><dd>${esc(r.wb)}</dd></div>`:''}<div><dt>Best for</dt><dd>${esc(r.best)}</dd></div>${r.avoid&&r.avoid!=='—'?`<div><dt>Avoid</dt><dd>${esc(r.avoid)}</dd></div>`:''}</dl>
 <button class="btn primary dialbtn" data-k="${LK.k}">Dial it in step by step</button>
 ${rdl(r)}
 <details class="lmore"><summary>Every number, and where it came from</summary>${lookSettings(r,{})}${r.note?`<p class="muted" style="font-size:13px">${esc(r.note)}</p>`:''}${r.src?`<p><a href="${r.src}" target="_blank" rel="noopener">Source</a></p>`:''}</details>`;
 lkCam();lkPaint();}
const renderCompare=renderLook;
function lkScene(k){pscene=LK.sc=k;try{localStorage.setItem('om3pscene',k)}catch(e){}renderLook();renderRecipes();}
function lkReady(){renderLook();renderRecipes();if(typeof renderSlots==='function')renderSlots();if(typeof renderTour==='function')renderTour();}
function onPhotoReady(){Object.keys(PBASE).forEach(k=>{if(k.startsWith('photo'))delete PBASE[k]});Object.keys(PREV).forEach(k=>{if(k.endsWith('|photo'))delete PREV[k]});if(typeof simPhotoReady==='function')simPhotoReady();if(LK.r&&$('#lkA')){renderLook();if(pscene==='photo')renderRecipes();}}
$('#compare').addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
 if(b=q('[data-n]')){const L=lkList(),i=L.indexOf(LK.k);openLook(L[(Math.max(0,i)+ +b.dataset.n+L.length)%L.length]);}
 else if(b=q('[data-sc]'))lkScene(b.dataset.sc);
 else if(b=q('[data-it]')){LK.item=+b.dataset.it;lkCam();}
 else if(b=q('[data-hue]')){LK.sel=+b.dataset.hue;LK.all=false;lkCam();}
 else if(b=q('[data-d]')){const id=b.dataset.d;lkTurn(id);const n=$(`#lkD [data-d="${id}"]`);n&&n.focus({preventScroll:true});}
 else if(b=q('[data-a]')){if(b.dataset.a==='all')LK.all=!LK.all;else LK.r=lkCopy(LK.k);lkCam();lkPaint();}
 else if(b=q('.dialbtn'))diOpen(+b.dataset.k);});
$('#compare').addEventListener('change',e=>{if(e.target.id==='cmpFile')loadUserPhoto(e.target.files[0],()=>{pscene=LK.sc='photo';try{localStorage.setItem('om3pscene','photo')}catch(er){}onPhotoReady();});});
{const el=$('#compare');let on=false;const mv=e=>{const b=$('#lkStage').getBoundingClientRect();lkSlide((e.clientX-b.left)/b.width*100);};
 el.addEventListener('pointerdown',e=>{if(!e.target.closest('#lkStage'))return;on=true;try{$('#lkStage').setPointerCapture(e.pointerId)}catch(_){}mv(e);});
 el.addEventListener('pointermove',e=>{if(on)mv(e);});['pointerup','pointercancel'].forEach(n=>el.addEventListener(n,()=>{on=false;}));
 el.addEventListener('keydown',e=>{if(e.target.id==='lkH'&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();lkSlide(LK.x+(e.key==='ArrowRight'?5:-5));}});}
const AUTH=['all',...new Set(RECIPES.map(r=>r.a))];
const rchips=$('#rchips');
[['all','All'],['color','Colour'],['mono','Mono'],['fav','★ Favourites']].forEach(([k,l])=>{const b=document.createElement('button');b.textContent=l;b.onclick=()=>{rtype=k;renderRecipes();};b.dataset.k=k;rchips.appendChild(b);});
$('#rauth').innerHTML=AUTH.map(a=>`<option value="${esc(a)}">${a==='all'?'All makers':esc(a)}</option>`).join('');$('#rauth').onchange=e=>{rauth=e.target.value;renderRecipes();};
const lkShown=()=>RECIPES.filter(r=>(rtype==='all'||r.type===rtype||(rtype==='fav'&&isFav(r)))&&(rauth==='all'||r.a===rauth));
const lkList=()=>{const l=lkShown().map(r=>RECIPES.indexOf(r));return l.length?l:RECIPES.map((_,i)=>i);};
function renderRecipes(){
 rchips.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===rtype));
 const list=lkShown();$('#rcount').textContent=list.length?`${list.length} looks. Tap one to open it above.`:'Nothing here yet. Tap the star on a look to keep it here.';
 $('#rgrid').innerHTML=list.map(r=>{const k=RECIPES.indexOf(r);
  return `<div class="recipe ${k===LK.k?'on':''}" data-k="${k}"><button class="ropen" data-k="${k}" aria-label="Open ${esc(r.n)} by ${esc(r.a)}"><span class="rpic"><img alt="" data-pv="${k}|${pscene}">${wheelSVG(r)}</span><b>${esc(r.n)}</b><span class="by">${esc(r.a)}</span></button><button class="fav ${isFav(r)?'on':''}" data-k="${k}" aria-pressed="${isFav(r)}" aria-label="Favourite ${esc(r.n)}">${isFav(r)?'★':'☆'}</button></div>`;}).join('');
 lazyPv();}
$('#rgrid').addEventListener('click',e=>{const f=e.target.closest('.fav');if(f){toggleFav(RECIPES[+f.dataset.k]);const on=isFav(RECIPES[+f.dataset.k]);f.classList.toggle('on',on);f.textContent=on?'★':'☆';f.setAttribute('aria-pressed',on);if(rtype==='fav')renderRecipes();return;}const c=e.target.closest('.ropen');if(c)openLook(+c.dataset.k,true);});
$('#bases').innerHTML=`<dl class="kv">${Object.entries(BASES).map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl><p class="muted" style="font-size:13px;margin:8px 0 0">COLOR 1–3 and MONO 1–3 match the Pen-F; COLOR 4 and MONO 4 are new to the OM-3. Every recipe here overrides the base's colour values anyway — the base mostly matters for mono grain and the hidden curve.</p>`;
renderRecipes();
// ---- theme toggle
const root=document.documentElement;
try{const t=localStorage.getItem('om3theme');if(t)root.dataset.theme=t;}catch(e){}
$('#theme').onclick=()=>{const cur=root.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');const nx=cur==='dark'?'light':'dark';root.dataset.theme=nx;try{localStorage.setItem('om3theme',nx)}catch(e){}};

// ---- overview map follows genre
const _r2=render;render=function(){_r2();const g=GENRES.find(x=>x.k===genre);$('#wGenre').textContent=g.n;renderTree();};

// ---- overview: a short picture tour
function tourPic(k){const g=GENRES.find(x=>x.k===genre);
 if(k==='dial'){const L=['P','A','S','M','B','C5','C4','C3','C2','C1'],cur=L.indexOf(g.c),st=360/L.length;return `<svg viewBox="0 0 300 200"><circle cx="150" cy="118" r="80" fill="#1b1d20" stroke="#4a4d54" stroke-width="3"/>${Array.from({length:60},(_,i)=>{const a=i*6*Math.PI/180;return `<path d="M${(150+80*Math.sin(a)).toFixed(1)} ${(118-80*Math.cos(a)).toFixed(1)}L${(150+86*Math.sin(a)).toFixed(1)} ${(118-86*Math.cos(a)).toFixed(1)}" stroke="#4a4d54" stroke-width="3"/>`}).join('')}<circle cx="150" cy="118" r="34" fill="#25282c"/><g class="tdial" style="transform:rotate(${-cur*st}deg)">${L.map((l,i)=>{const s=GENRES.find(x=>x.c===l);return `<g transform="rotate(${i*st} 150 118)"><text x="150" y="64" text-anchor="middle" font-size="19" font-weight="650" fill="${i===cur?'#ff6a4d':s?'#fff':'#8d9097'}" ${s?`data-g="${s.k}" style="cursor:pointer"`:''}>${l}</text></g>`}).join('')}</g><path d="M150 26l-7-12h14z" fill="#ff6a4d"/><text x="150" y="123" text-anchor="middle" font-size="13" fill="#d9dadd">${esc(g.n)}</text></svg>`;}
 if(k==='dials'){const d=DIALS[g.mode];const cap=s=>s[0].toUpperCase()+s.slice(1);const kn=(x,y,r)=>Array.from({length:30},(_,i)=>{const a=i*12*Math.PI/180;return `M${(x+r*Math.cos(a)).toFixed(1)} ${(y+r*Math.sin(a)).toFixed(1)}L${(x+(r+5)*Math.cos(a)).toFixed(1)} ${(y+(r+5)*Math.sin(a)).toFixed(1)}`}).join('');
  return `<svg viewBox="0 0 300 200"><rect x="58" y="4" width="76" height="62" rx="5" fill="#25282c" stroke="#4a4d54" stroke-width="2"/><path d="M58 22h76M58 34h76M58 46h76" stroke="#4a4d54" stroke-width="2"/><rect x="14" y="62" width="272" height="72" rx="16" fill="#1b1d20" stroke="#4a4d54" stroke-width="2"/><rect x="68" y="62" width="56" height="78" rx="6" fill="#25282c" stroke="#4a4d54" stroke-width="2"/><circle cx="40" cy="98" r="14" fill="#25282c" stroke="#4a4d54" stroke-width="2"/><circle cx="188" cy="102" r="17" fill="#25282c" stroke="#4a4d54" stroke-width="2"/><circle cx="234" cy="84" r="14" fill="#2a2c30"/><path d="${kn(234,84,14)}" stroke="#ff6a4d" stroke-width="3"/><circle cx="234" cy="84" r="7" fill="#d9dadd"/><circle cx="244" cy="122" r="11" fill="#2a2c30"/><path d="${kn(244,122,11)}" stroke="#ff6a4d" stroke-width="3"/>
  <path d="M234 64V50M244 139v12" stroke="#ff6a4d" stroke-width="1.5"/><text x="290" y="26" text-anchor="end" font-size="11" fill="#8d9097">Front dial, by the shutter</text><text x="290" y="42" text-anchor="end" font-size="13" font-weight="650" fill="#fff">${cap(DNAME[d.front])}</text><text x="290" y="166" text-anchor="end" font-size="11" fill="#8d9097">Rear dial, under your thumb</text><text x="290" y="183" text-anchor="end" font-size="13" font-weight="650" fill="#fff">${cap(DNAME[d.rear])}</text><text x="14" y="183" font-size="11" fill="#8d9097">${g.c}, seen from above</text></svg>`;}
 if(k==='looks'){const r=RECIPES.find(x=>x.n==='Velvia 100 / Ilfochrome')||RECIPES[0];return `<div class="tsplit"><canvas data-tl="temple|"></canvas><canvas data-tl="temple|${RECIPES.indexOf(r)}" class="half"></canvas>${wheelSVG(r)}</div>`;}
 if(k==='cp')return `<svg viewBox="0 0 300 200">${[0,1,2,3].map(i=>`<g transform="translate(${26+i*16} ${30+i*12})" opacity="${.4+i*.2}"><rect width="104" height="72" rx="4" fill="#2a2c30" stroke="#8d9097"/><path d="M6 62l26-34 18 22 14-16 34 28z" fill="#5c6169"/><circle cx="78" cy="${18+i*2}" r="7" fill="#d9dadd"/></g>`).join('')}<path d="M190 104h22m-8-8l8 8-8 8" fill="none" stroke="#ff6a4d" stroke-width="3"/><rect x="222" y="66" width="70" height="76" rx="6" fill="#ff6a4d"/><path d="M228 134l20-32 14 20 10-14 14 26z" fill="#7a2415"/><circle cx="272" cy="84" r="8" fill="#fff"/><rect x="228" y="162" width="58" height="24" rx="12" fill="#2a2c30" stroke="#8d9097"/><text x="257" y="179" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">CP</text></svg>`;
 return `<div class="tsplit"><canvas data-tl="cat|"></canvas><svg class="tover" viewBox="0 0 300 200"><rect x="35" y="14" width="205" height="172" rx="4" fill="none" stroke="#fff" stroke-width="2"/><rect x="88" y="52" width="50" height="46" rx="3" fill="none" stroke="#5dff7e" stroke-width="3"/></svg></div>`;}
const TOUR=[['dial','One turn, five cameras','C1 to C5 each bring back a whole setup. Tap one to try it.','planner','See my slots'],
 ['dials','Two dials do most of the work','In A and S, your thumb sets the main thing and the front dial makes it brighter or darker.','buttons','Learn the buttons'],
 ['looks','A look for every mood','The Creative Dial on the front holds four colour and four black-and-white looks in each slot.','sims','Play with looks'],
 ['focus','Half-press, and it finds the eye','Switch on Subject Detection for people, birds or pets, and focus follows them.','focus','Focus help'],
 ['cp','Many shots, one photo','Hold CP and turn a dial for smooth water, darker skies or deeper focus.','workflow','When to use it']];
function renderTour(){const el=$('#tour');if(!el)return;const x=el.scrollLeft;
 el.innerHTML=TOUR.map(([k,t,d,s,b])=>`<article class="tcard"><div class="tpic">${tourPic(k)}</div><h3>${t}</h3><p>${d}</p><a href="#${s}" data-go="${s}">${b} ›</a></article>`).join('');el.scrollLeft=x;
 el.querySelectorAll('canvas[data-tl]').forEach(c=>{const [sc,k]=c.dataset.tl.split('|');drawLook(c,k===''?null:RECIPES[+k],sc,480);});}
$('#tour').addEventListener('click',e=>{const g=e.target.closest('[data-g]');if(g){const i=GENRES.findIndex(x=>x.k===g.dataset.g);document.querySelectorAll('#dial button')[i].click();}});
const _rTour=render;render=function(){_rTour();renderTour();};
// ---- decision tree
const TREE={"q": "What are you looking at?", "o": [{"l": "A landscape or view", "n": {"q": "What is the light and movement like?", "o": [{"l": "Even light, nothing special", "a": {"t": "C1 · 9mm or 12-40", "d": "A, f/5.6–8, ISO 200. Focus about a third of the way in."}}, {"l": "Bright sky, dark ground", "a": {"t": "C1 + Live GND", "d": "Hold CP and turn to Live GND. Start at GND4, Medium edge, line on the horizon. It works in A."}}, {"l": "I want water or cloud smooth", "a": {"t": "Dial to S + Live ND", "d": "Live ND does not work in A. ISO 200, ND64, about 1/2 s in daylight. Brace on something solid."}}]}}, {"l": "A bird or animal", "n": {"q": "What is it doing?", "o": [{"l": "Moving fast", "a": {"t": "C2 · 75mm", "d": "S, 1/2000 s, Auto ISO, C-AF with bird or animal detection. Follow it before you press."}}, {"l": "Sitting, about to go", "a": {"t": "C2 + Pro Capture", "d": "Half-press and hold, then press fully when it goes. It saves the frames from just before."}}]}}, {"l": "People or street", "n": {"q": "What do you want?", "o": [{"l": "Sharp, by day", "a": {"t": "C3 · 20mm, 12-40 or 45mm", "d": "S, 1/250 s, Auto ISO, face and eye detection."}}, {"l": "Sharp, at night", "a": {"t": "C3 · 20mm", "d": "S, 1/60–1/125 s, Auto ISO to 6400, exposure compensation −0.7 to −1.3. COLOR 3 is Tokyo Cyberpunk."}}, {"l": "Blurred crowds or light trails", "a": {"t": "C3 + Live ND", "d": "ISO 200–800. Crowds 1/2–1 s, traffic 4–8 s. Brace on a railing."}}, {"l": "A portrait", "a": {"t": "Dial to A · 45mm, or 60mm macro", "d": "45mm at f/1.8–2.8, or the 60mm at f/2.8 with its limiter switch at 0.4 m–∞. Eye detection on, focus on the near eye."}}]}}, {"l": "Something small: insect, flower, toy, food", "n": {"q": "Is it keeping still?", "o": [{"l": "Yes, and I want it all sharp", "a": {"t": "C4 · 60mm macro + Focus Stacking", "d": "A, f/4–5.6, 10 shots (5–8 handheld), differential 2–3, limiter switch 0.19–0.4 m. Focus just behind the front edge."}}, {"l": "Yes, with a soft background", "a": {"t": "C4 · 60mm macro", "d": "A, f/2.8–4, one shot, 1/250 s or faster handheld. Focus on the part that matters."}}, {"l": "No, it moves", "a": {"t": "C4 · 60mm macro, single shots", "d": "Focus Stacking off. f/5.6–8, 1/250 s or faster, ISO Auto. Rock in and out and shoot a burst."}}]}}, {"l": "The night", "n": {"q": "What is in the picture?", "o": [{"l": "City lights, camera braced", "a": {"t": "C5", "d": "M, ISO 200, f/5.6–8, start at 4 s, stabiliser off, 2-second timer."}}, {"l": "Light trails building up", "a": {"t": "Dial to B · Live Composite", "d": "Live Composite is on B, not C5. Press to set the base frame, press to start, press to stop."}}, {"l": "Stars", "a": {"t": "C5 · 9mm", "d": "M, f/1.7–2, 10–15 s, ISO 1600–3200, Starry Sky AF."}}]}}]};
let treePath=[];
function renderTree(){
 let node=TREE;treePath.forEach(i=>node=node.o[i].n||node.o[i]);
 const el=$('#tree');
 const crumb=treePath.length?`<div class="crumb">${treePath.map((i,d)=>{let n=TREE;for(let k=0;k<d;k++)n=n.o[treePath[k]].n;return esc(n.o[i].l)}).join(' › ')} · <a href="#" id="treeBack">back</a></div>`:'';
 if(node.a){el.innerHTML=crumb+`<div class="ans"><b>${esc(node.a.t)}</b>${esc(node.a.d)}</div><button class="btn small" id="treeReset" style="margin-top:8px">Start over</button>`;}
 else{el.innerHTML=crumb+`<div class="q">${esc(node.q)}</div><div class="opts">${node.o.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o.l)}</button>`).join('')}</div>`;}
 el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{treePath.push(+b.dataset.i);renderTree();});
 const bk=el.querySelector('#treeBack');if(bk)bk.onclick=e=>{e.preventDefault();treePath.pop();renderTree();};
 const rs=el.querySelector('#treeReset');if(rs)rs.onclick=()=>{treePath=[];renderTree();};
}

// every number for one look, in the order the camera shows them
function lookSettings(r,it){const f=v=>v==null?'—':(v>0?'+':'')+v;
 const wheel=r.type==='color'?`<h4 class="lh">Color Vivid — the colour ring</h4><div class="cgrid">${r.c.map((v,j)=>`<div><i style="background:hsl(${HUES[j]} 80% 52%)"></i>${j===0?12:j} · ${CLOCKNAME[j]}<b>${f(v)}</b></div>`).join('')}</div>`
  :`<h4 class="lh">Mono</h4><div class="lrows"><div>Color Filter<b>${esc(r.filter)}</b></div><div>Film Grain<b>${esc(r.grain)}</b></div><div>Monochrome Color<b>${esc(r.tone)}</b></div></div>`;
 const tone=`<h4 class="lh">Highlight &amp; Shadow</h4><div class="lrows"><div>Shadow<b>${f(r.curve[0])}</b></div><div>Midtone<b>${f(r.curve[1])}</b></div><div>Highlight<b>${f(r.curve[2])}</b></div></div>
 <h4 class="lh">Then</h4><div class="lrows"><div>Shading<b>${f(r.shade)}</b></div><div>Sharpness<b>${f(r.sharp)}</b></div><div>Contrast<b>${f(r.con)}</b></div></div>`;
 const wb=it.wb?`<h4 class="lh">White balance</h4><div class="lrows"><div style="grid-column:1/-1">${esc(it.wb)}</div></div>`:'';
 return `<div class="lset">${wheel}${tone}${wb}${r.partial?'<p class="partial">The source only gives part of this curve.</p>':''}</div>`;}
const NIGHT_LOOKS=['Neon Noir','Tokyo Noir','Tokyo Cyberpunk','Mono-Crunch','Static'];

// ---- slot planner (v2: each look carries its profile number and WB mode)
const PRESET=[
 {genre:'landscape',color:[{n:'OMTC Soft',a:"Ali O'Keefe",p:1,wb:'Auto · shift A2 · Keep Warm Colour off'},{n:'OMTC Chrome',a:"Ali O'Keefe",p:4,wb:'Custom 5600K · shift A1 M2'}],mono:[{n:'High Noon',a:'Jerred Z',p:1}]},
 {genre:'bif',color:[],mono:[]},
 {genre:'street',color:[{n:'OMTC Warm',a:"Ali O'Keefe",p:1,wb:'Auto · shift A4 M1 · Keep Warm Colour off'},{n:'Tokyo Cyberpunk',a:'Your Tokyo plan',p:3,wb:'Custom 3400K · shift B3 M2'}],mono:[{n:'Tokyo Noir',a:'OM-3 Field Guide',p:2},{n:'HP5-ish (Mono 4 tweak)',a:'Rob Trek',p:4}]},
 {genre:'macro',color:[],mono:[]},
 {genre:'astro',color:[],mono:[]},
 {genre:'pasm',color:[],mono:[]},
];
const FULLPLAN=[{"genre": "landscape", "color": [{"n": "OMTC Soft", "a": "Ali O'Keefe", "p": 1, "wb": "Auto · shift A2 · Keep Warm Colour off"}, {"n": "Velvia 100 / Ilfochrome", "a": "tom jackson", "p": 2, "wb": "Sunny · shift A2 M2", "note": "Uses Sunny so it can keep its own shift. Daylight look anyway."}, {"n": "Fuji Classic Chrome", "a": "Jack Wang", "p": 3, "wb": "Auto · shift A2 · Keep Warm Colour off", "note": "Shares C1's Auto A2. The recipe wants A2 G1, one step greener."}, {"n": "OMTC Chrome", "a": "Ali O'Keefe", "p": 4, "wb": "Custom 5600K · shift A1 M2"}], "mono": [{"n": "OMTC Mono", "a": "Ali O'Keefe", "p": 1}, {"n": "Mono-Crunch", "a": "Jack Wang", "p": 2}]}, {"genre": "bif", "color": [{"n": "Eternal Sunshine", "a": "Jerred Z", "p": 1, "wb": "Sunny · shift A7 M5"}, {"n": "Everyday Chrome", "a": "VideoPic", "p": 2, "wb": "Auto · no shift"}, {"n": "Kodachrome 64", "a": "GarethB (mu-43)", "p": 3, "wb": "Auto · no shift"}, {"n": "Classic Chrome spirit", "a": "decades (mu-43)", "p": 4, "wb": "Auto · no shift"}], "mono": [{"n": "High Noon", "a": "Jerred Z", "p": 1, "wb": "Custom 5300K · shift A5 M4"}, {"n": "Black Glass", "a": "Jerred Z", "p": 2, "wb": "Custom 5300K · shift A5 M4"}, {"n": "Silver and Dust", "a": "Jerred Z", "p": 3, "wb": "Custom 5300K · shift A5 M4"}, {"n": "Static", "a": "Jerred Z", "p": 4, "wb": "Custom 5300K · shift A5 M4"}]}, {"genre": "street", "color": [{"n": "OMTC Warm", "a": "Ali O'Keefe", "p": 1, "wb": "Auto · shift A4 M1 · Keep Warm Colour off"}, {"n": "OMTC Cool", "a": "Ali O'Keefe", "p": 2, "wb": "Sunny · shift A2 M1", "note": "Uses Sunny so it can keep its own shift. Fine in daylight; under street lights it reads cooler than the recipe."}, {"n": "Tokyo Cyberpunk", "a": "Your Tokyo plan", "p": 3, "wb": "Custom 3400K · shift B3 M2"}, {"n": "Kodachrome 64", "a": "James Bloomer", "p": 4, "wb": "Auto · shift A4 M1 · Keep Warm Colour off", "note": "Shares C3's Auto A4 M1. The recipe wants A3 G1, a touch less warm and greener."}], "mono": [{"n": "Tokyo Noir", "a": "OM-3 Field Guide", "p": 2}, {"n": "HP5-ish (Mono 4 tweak)", "a": "Rob Trek", "p": 4}]}, {"genre": "macro", "color": [{"n": "City Look", "a": "Giuseppe Ardica", "p": 1, "wb": "Auto · no shift"}, {"n": "Portra 160 VC", "a": "VideoPic", "p": 2, "wb": "Auto · no shift", "note": "Shares C4's Auto with no shift. The recipe wants A1, one step warmer."}, {"n": "Portra 160 NC", "a": "VideoPic", "p": 3, "wb": "Sunny · shift B1", "note": "Uses Sunny so it can keep its own shift."}, {"n": "Film Chrome Rich", "a": "Dave Herring", "p": 4, "wb": "Custom 5200K · shift A1 M1"}], "mono": [{"n": "MonoPunch", "a": "Stuart Hyde", "p": 1, "wb": "Auto · no shift"}, {"n": "X-Monochrome", "a": "James Bloomer", "p": 2, "wb": "Auto · no shift", "note": "Shares C4's Auto. The recipe wants B2; on a mono look that slightly changes how blues and yellows turn to grey."}]}, {"genre": "astro", "color": [{"n": "Neon Noir", "a": "OM-3 Field Guide", "p": 1, "wb": "Custom 3800K · shift B2 M1"}, {"n": "Kodachrome 25 (v2)", "a": "BushmanOrig (mu-43)", "p": 2, "wb": "Auto · shift A1 M2"}, {"n": "Kodachrome 25", "a": "VideoPic", "p": 3, "wb": "Auto · shift A1 M2"}, {"n": "Kodachrome 25", "a": "GarethB (mu-43)", "p": 4, "wb": "Sunny · shift B2 G2", "note": "Uses Sunny so it can keep its own shift. Kodachrome 25 was a daylight film anyway."}], "mono": []}, {"genre": "pasm", "color": [{"n": "Kodachrome 64", "a": "VideoPic", "p": 1, "wb": "Auto · shift B1 G1"}, {"n": "Muted lifted", "a": "MPLS Runner (mu-43)", "p": 2, "wb": "Sunny · shift B1 G3", "note": "Uses Sunny so it can keep its own shift."}, {"n": "Olympus E-1 1020 RGB", "a": "VideoPic", "p": 3, "wb": "Auto · shift B1 G1", "note": "Shares A/S/M's Auto B1 G1. The recipe wants no shift."}, {"n": "Olympus E-1 2010 CYM", "a": "VideoPic", "p": 4, "wb": "Auto · shift B1 G1", "note": "Shares A/S/M's Auto B1 G1. The recipe wants no shift."}], "mono": []}];
const wbNorm=w=>(w||'').replace(/Keep Warm Colou?r off/i,'').replace(/shift/ig,'').replace(/no/ig,'').replace(/[·\s]+/g,' ').trim().toLowerCase();
function wbClash(s){const md=w=>{const m=(w||'').split('·')[0].trim();return /custom|cwb|\d{4,5}\s*k/i.test(m)?'Custom':m.split(' ')[0];};const seen={};for(const x of s.color.concat(s.mono)){if(!x.wb)continue;const m=md(x.wb),n=wbNorm(x.wb);if(seen[m]!=null&&seen[m]!==n)return m;seen[m]=n;}return '';}
const PASM='A/S/M';
const slotName=i=>i<5?`C${i+1}`:PASM;
const emptyPlan=()=>[...GENRES.map(g=>({genre:g.k,color:[],mono:[]})),{genre:'pasm',color:[],mono:[]}];
let plan;
try{plan=JSON.parse(localStorage.getItem('om3plan'))}catch(e){}
if(!plan)plan=emptyPlan();
// convert plans saved by older versions (plain names) to items
if(plan.length<6)plan.push({genre:'pasm',color:[],mono:[]});
plan.forEach(s=>['color','mono'].forEach(t=>{s[t]=(s[t]||[]).map((it,j)=>typeof it==='string'?{n:it,p:j+1}:it)}));
function savePlan(){try{localStorage.setItem('om3plan',JSON.stringify(plan))}catch(e){}}
const findR=(it,type)=>RECIPES.find(x=>x.n===it.n&&x.type===type&&(!it.a||x.a===it.a));
// recipe WB written in camera terms: A–B and G–M axes; A-2 becomes B2
function camWB(wb){if(!wb)return'';wb=wb.replace(/^\s*(\d{4,5}\s*K)/i,'Custom $1');return wb.replace(/A\s*-\s*(\d)/g,'B$1').replace(/A\s*\+\s*(\d)/g,'A$1').replace(/M\s*\+\s*(\d)/g,'M$1').replace(/M\s*-\s*(\d)/g,'G$1').replace(/G\s*\+\s*(\d)/g,'G$1');}
const PNAME=(t,p)=>`${t==='color'?'COLOR':'MONO'} ${p}`;
function renderSlots(){
 $('#slots').innerHTML=plan.map((s,i)=>{
  const mk=(list,type)=>list.map((it,j)=>[it,j]).sort((x,y)=>x[0].p-y[0].p).map(([it,j])=>{const r=findR(it,type);if(!r)return'';
   const k=RECIPES.indexOf(r),P=PNAME(type,it.p),wbm=it.wb?it.wb.split('·')[0].trim():'';
   const best=(r.best||'').split('. ')[0].replace(/\.?$/,'.');
   const night=NIGHT_LOOKS.includes(r.n);
   return `<div class="look"><div class="mini">${wheelSVG(r)}<span class="lname"><b>${esc(r.n)}</b><br><span class="by">${esc(r.a)}</span></span><select class="psel" data-s="${i}" data-t="${type}" data-j="${j}" aria-label="Profile number">${[1,2,3,4].map(p=>`<option value="${p}" ${p===it.p?'selected':''}>${PNAME(type,p)}</option>`).join('')}</select><button class="x" data-s="${i}" data-t="${type}" data-j="${j}" aria-label="Remove ${esc(r.n)}">×</button></div>
   <div class="luse">To use: Creative Dial <b>${P}</b>${wbm?` · WB <b>${esc(wbm)}</b>`:''}</div>
   <div class="lbest">${esc(best)}</div>
   <details class="lmore"><summary>Settings</summary>${lookSettings(r,it)}</details><details class="lmore"><summary>Preview and details</summary><img class="thumb" alt="Preview of ${esc(r.n)}${night?' on the neon street':''}" data-pv="${k}|${night?'neon':pscene}"><p class="lmood">${esc(r.mood)}</p><p><b>Best for:</b> ${esc(r.best)}${r.avoid&&r.avoid!=='—'?`<br><b>Avoid:</b> ${esc(r.avoid)}`:''}</p><button class="btn small dialslot" data-k="${k}" data-slot="${slotName(i)}" data-p="${it.p}" data-wb="${esc(it.wb||'')}">Dial it in step by step</button>${rdl(r,'small')}</details></div>`}).join('')
   +(list.length<4?`<div class="mini add" data-s="${i}" data-t="${type}">+ add ${type==='color'?'colour':'mono'} (${list.length}/4)</div>`:'');
  const used=t=>s[t].map(x=>x.p);const clash=['color','mono'].some(t=>new Set(used(t)).size!==used(t).length);
  const wbMode=w=>{const m=(w||'').split('·')[0].trim();return /custom|cwb|\d{4,5}\s*k/i.test(m)?'Custom':m.split(' ')[0];};const wbdup=wbClash(s);const wbclash=!!wbdup;
  return `<div class="slot"><div class="head">${i<5?`<div class="cnum">C${i+1}</div><select data-s="${i}" class="gsel">${GENRES.map(x=>`<option value="${x.k}" ${x.k===s.genre?'selected':''}>${x.n}</option>`).join('')}<option value="looks" ${s.genre==='looks'?'selected':''}>Looks only</option></select>`:`<div class="cnum">A</div><div><b>P / A / S / M / B</b><div class="by">One shared set for all five modes — your tasting slot. Nothing to save: these modes keep what you set.</div></div>`}</div>${clash?'<p class="partial">Two looks share a profile number — the second would overwrite the first.</p>':''}${wbclash?`<p class="partial">Two looks both need <b>${esc(wbdup)}</b> white balance. A dial position has one ${wbdup==='Custom'?'custom Kelvin value':'shift per WB mode'}, so one would overwrite the other. Give one a different WB mode, or move it to another slot.</p>`:''}${!wbclash&&s.color.concat(s.mono).filter(x=>x.wb).length>1?'<p class="wbnote">These looks share one white balance setting. Switch WB with the look — each WB mode keeps its own shift.</p>':''}
  <div class="slotgrid"><div><h4>Colour</h4>${mk(s.color,'color')}</div><div><h4>Mono</h4>${mk(s.mono,'mono')}</div></div>
</div>`;
 }).join('');
 $('#slots').querySelectorAll('.gsel').forEach(sel=>sel.onchange=()=>{plan[+sel.dataset.s].genre=sel.value;savePlan();});
 $('#slots').querySelectorAll('.psel').forEach(sel=>sel.onchange=()=>{plan[+sel.dataset.s][sel.dataset.t][+sel.dataset.j].p=+sel.value;savePlan();renderSlots();});
 $('#slots').querySelectorAll('.x').forEach(b=>b.onclick=()=>{plan[+b.dataset.s][b.dataset.t].splice(+b.dataset.j,1);savePlan();renderSlots();});
 $('#slots').querySelectorAll('.add').forEach(b=>b.onclick=()=>openPicker(+b.dataset.s,b.dataset.t));
 lazyPv();$('#slots').querySelectorAll('.dialslot').forEach(b=>b.onclick=()=>diOpen(+b.dataset.k,{slot:b.dataset.slot,p:+b.dataset.p,wb:b.dataset.wb}));
}
function openPicker(si,type){
 $('#pickTitle').textContent=`${slotName(si)} · add a ${type==='color'?'colour':'mono'} look`;
 const have=plan[si][type];
 $('#pickList').innerHTML=RECIPES.map((r,k)=>[r,k]).filter(([r])=>r.type===type&&!have.some(it=>it.n===r.n&&(!it.a||it.a===r.a))).sort((x,y)=>isFav(y[0])-isFav(x[0])).map(([r,k])=>`<div class="row" data-k="${k}">${wheelSVG(r)}<div><b>${isFav(r)?'★ ':''}${esc(r.n)}</b><div class="by">${esc(r.a)} · ${esc(r.base)}</div></div></div>`).join('');
 $('#pickList').querySelectorAll('.row').forEach(x=>x.onclick=()=>{const r=RECIPES[+x.dataset.k];const free=[1,2,3,4].find(p=>!have.some(it=>it.p===p))||1;have.push({n:r.n,a:r.a,p:free,wb:r.wb?camWB(r.wb):''});savePlan();$('#picker').classList.remove('on');renderSlots();});
 $('#picker').classList.add('on');
}
$('#pickClose').onclick=()=>$('#picker').classList.remove('on');
$('#picker').addEventListener('click',e=>{if(e.target.id==='picker')$('#picker').classList.remove('on')});
$('#planReset').onclick=()=>{plan=emptyPlan();savePlan();renderSlots();$('#planOut').innerHTML='';};
$('#planPreset').onclick=()=>{plan=JSON.parse(JSON.stringify(PRESET));savePlan();renderSlots();$('#planBtn').click();};
$('#planFull').onclick=()=>{if(plan.some(s=>s.color.length||s.mono.length)&&!confirm('Replace your current plan with the full-camera plan (every look in a place)?'))return;plan=JSON.parse(JSON.stringify(FULLPLAN));savePlan();renderSlots();const l=$('#loaded');l&&l.scrollIntoView({behavior:'smooth'});};
const f=v=>v==null?'—':(v>0?'+':'')+v;
$('#planBtn').onclick=()=>{
 let out='OM-3 LOOKS — LOADING CHECKLIST\n==============================\n';
 out+='\nFIRST, A ONE-OFF TEST\n  Load your first look below, then turn to a different C slot and open the same COLOR number.\n  Unchanged = each slot keeps its own looks (this plan works as written).\n  Changed   = looks are shared across the camera; tell Claude before loading more.\n';
 out+='\nON EVERY LOOK\n  Wheel: front dial picks the colour (0–11), rear dial sets the value. INFO toggles all colours / one.\n  Highlight & Shadow: INFO switches shadow / midtone / highlight; dials set them.\n  WB: OK → WB → choose mode → ▼ for the shift. Front dial = amber–blue (A/B), rear dial = green–magenta (G/M).\n  Manual p.225–229, p.234.\n';
 plan.forEach((s,i)=>{
  if(!s.color.length&&!s.mono.length)return;
  const g=GENRES.find(x=>x.k===s.genre);
  out+=i<5?`\n────────────────────────────\nC${i+1}  ${g?g.n:'Looks only'}\n  Turn the mode dial to C${i+1} first.\n`:`\n────────────────────────────\nP / A / S / M / B  (tasting slot)\n  Turn the mode dial to A (or P, S, M). These five share one set of looks.\n`;
  let step=1;
  const doList=(list,type)=>[...list].sort((a,b)=>a.p-b.p).forEach(it=>{const r=findR(it,type);if(!r)return;
   out+=`\n  ${step++}. ${PNAME(type,it.p)} ← ${r.n} (${r.a})\n`;
   out+=`     Creative Dial to ${type==='color'?'COLOR':'MONO'}, rear dial to ${PNAME(type,it.p)}\n`;
   if(type==='color')out+=`     Color Vivid (clockwise from yellow at the top):\n       ${r.c.map((v,k)=>`${k===0?12:k} ${CLOCKNAME[k]} ${f(v)}`).join(' · ')}\n`;
   else out+=`     Filter ${r.filter} · Grain ${r.grain} · Tone ${r.tone}\n`;
   out+=`     Shadow ${f(r.curve[0])} · Midtone ${f(r.curve[1])} · Highlight ${f(r.curve[2])} · Shading ${f(r.shade)} · Sharpness ${f(r.sharp)} · Contrast ${f(r.con)}\n`;
   if(it.wb)out+=`     WB     ${it.wb}\n     To use: Creative Dial ${PNAME(type,it.p)} + WB ${it.wb.split('·')[0].trim()}\n`;
   else out+=`     To use: Creative Dial ${PNAME(type,it.p)}\n`;});
  doList(s.color,'color');doList(s.mono,'mono');
  out+=i<5?`\n  ${step}. Save into C${i+1}: MENU → camera tab → 1. Basic Settings/Image Quality → Custom Mode → C${i+1} → Assign → Set\n`:`\n  ${step}. Nothing to save: P/A/S/M keep what you set.\n`;
 });
 out+='\nWhen a slot feels right: Custom Mode → Save Settings → Reset, so accidental changes are discarded.';
 $('#planOut').innerHTML=`<pre class="plan">${esc(out)}</pre><button class="btn" id="copyPlan">Copy checklist</button>`;
 $('#copyPlan').onclick=()=>{try{navigator.clipboard.writeText(out).then(()=>{$('#copyPlan').textContent='Copied'},()=>{$('#copyPlan').textContent='Copy blocked — select the text instead'})}catch(e){}};
};

// ---- learn
const GLOSS=[
 ['AEL','Auto-exposure lock: keeps the brightness fixed while you recompose. No button does this for photos as the camera comes; you can give the job to one.'],
 ['AF-ON / BBF','The button under your thumb that focuses. Back-button focus means only that button focuses and the shutter just shoots. It is optional.'],
 ['AF limiter','Tells autofocus to ignore distances outside a range — stops it hunting to infinity when a bird drops behind a branch.'],
 ['Blinkies','Highlight/shadow warnings: flashing areas that are clipped white or black.'],
 ['Bulb / Live Time','Exposures longer than 60 s. Live Time shows the picture building up so you can stop when it looks right.'],
 ['C-AF / S-AF / MF','Continuous (tracks movement), single (locks once), manual.'],
 ['CP button','Computational modes: High Res, Live ND, Live GND, Focus Stacking, HDR and Multiple Exposure. Press for the last one you used; hold and turn a dial to change.'],
 ['DR','Dynamic range — how much brighter the brightest and darker the darkest parts can be before they clip.'],
 ['ESP','OM System\'s matrix/evaluative metering — reads the whole frame.'],
 ['ETTR','Expose to the right: push the histogram as far right as it goes without clipping, for the cleanest file.'],
 ['Focus bracket / stack','Camera shoots a series stepping focus; stacking merges them for front-to-back sharpness.'],
 ['GND','Graduated ND: darkens one half of the frame (usually sky). Live GND is the computational version on CP.'],
 ['HDR','High dynamic range: several frames, some brighter and some darker, merged so the sky and the shadows both keep detail.'],
 ['HHHR','Handheld Hi-Res: 50 MP composite from a burst, no tripod.'],
 ['Keep Warm Colour','Auto WB option that leaves tungsten light warm. Most recipes turn it off.'],
 ['Live ND','Computational neutral density up to ND64 (6 stops) by stacking frames — no glass needed.'],
 ['MF clutch','Pull the focus ring back on some PRO lenses, like the 12-40, to go straight to manual focus.'],
 ['ND stops','Each stop halves the light. ND8 = 3 stops, ND64 = 6, ND1000 = 10.'],
 ['Night LV','Brightens the live view in the dark, at the cost of a laggy, grainy preview.'],
 ['NR','Long-exposure noise reduction: a second dark frame as long as the first. A 30-second shot takes a minute.'],
 ['Peaking','Outlines the sharpest edges in colour while manual focusing.'],
 ['Pro Capture','Buffers frames while half-pressed, keeps the ones before you fully pressed. Plain ProCap runs up to 20 frames a second.'],
 ['SCP','Super Control Panel: the one-screen summary of every live setting. OK button opens it.'],
 ['SH1 / SH2','Silent high-speed bursts. SH1 fixes focus and exposure on frame one; SH2 keeps tracking.'],
 ['SIS','Stabiliser in the camera body. Turn it off when the camera is on something solid.'],
 ['Spot (Sh)','Spot metering for shadows: the dark thing you point at stays dark in the photo.'],
 ['WB shift A / G / M','Two axes: amber–blue (front dial) and green–magenta (rear dial). A3 G1 means 3 toward amber, 1 toward green. A−2 in a recipe is B2 on the camera. The shift is stored per WB mode, so each look needs its own WB mode.'],
];
function renderGloss(q=''){q=q.toLowerCase();$('#gl').innerHTML=GLOSS.filter(([t,d])=>!q||(t+d).toLowerCase().includes(q)).map(([t,d])=>`<div><b>${esc(t)}${GLOSS_PG[t]?`<span class="mpg">p.${GLOSS_PG[t]}</span>`:''}</b>${esc(d)}</div>`).join('')||'<p class="muted">No match.</p>';}
function renderToc(q=''){q=q.toLowerCase().trim();const l=q?TOC.filter(([t])=>t.toLowerCase().includes(q)).slice(0,40):[];$('#tcount').textContent=q?`${l.length} entries${l.length===40?' (first 40)':''}`:'';$('#tocl').innerHTML=l.map(([t,p])=>`<div><b>${esc(t)}<span class="mpg">p.${p}</span></b></div>`).join('');}
$('#tq').addEventListener('input',e=>renderToc(e.target.value));
$('#lessons').innerHTML=LESSONS.map((L,i)=>`<details ${i===0?'open':''}><summary>${esc(L.t)}</summary><div class="body"><ul>${L.b.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="mpg">Manual: ${L.p.map(p=>'p.'+p).join(' · ')}</div></div></details>`).join('');
$('#gq').addEventListener('input',e=>renderGloss(e.target.value));

// ---- boot

// ===== menu simulator
const MENUTXT=`@1|Camera 1
#1. Basic Settings/Image Quality
Custom Mode||78|Your C1 to C5 slots. Set the camera up how you like, then open a slot here and choose Assign to store it.
>C1|Recall · Assign · Save Settings · Name
>C2|Recall · Assign · Save Settings · Name
>C3|Recall · Assign · Save Settings · Name
>C4|Recall · Assign · Save Settings · Name
>C5|Recall · Assign · Save Settings · Name
Image Quality|LF|209|The file the camera writes. LF is a large, fine JPEG. LF+RAW adds a safety copy you can rework later.
Image Quality Detailed Settings||215|The four JPEG size and compression choices you can pick from.
>1|Large · SF
>2|Large · F
>3|Large · N
>4|Middle · N
Image Aspect|4:3|217|The shape of the frame. 4:3 uses the whole sensor.
Image Review|Off|55|Shows each photo for a moment after you take it.
Shading Comp.|Off|218|Brightens dark corners caused by the lens. Can add a little noise at high ISO.
#2. Picture Mode/WB
Picture Mode|Natural|220|How colours are treated when the Creative Dial is not on COLOR or MONO.
Picture Mode Settings|All on|231|Hide picture modes you never use, so the list is shorter.
WB|WB Auto|232|White balance: how warm or cool the picture is. A look does not carry this, so check it when you switch looks.
All WB Compensation||238|Nudges every white balance setting at once, amber to blue and green to magenta.
>A-B|0
>G-M|0
WB Auto: Keep Warm Color|On|239|Keeps the glow of warm lamps in auto white balance. Many looks here ask for Off.
Flash+WB|Off|240|A separate white balance for flash photos.
Color Space|sRGB|241|sRGB is right for phones, screens and most prints.
#3. ISO/Noise Reduction
ISO-A Upper/Default||167|How far Auto ISO may climb, and where it likes to sit.
>Upper Limit|25600
>Default|200
ISO-A Lowest S/S|Auto|168|The slowest shutter speed before Auto ISO starts to climb.
ISO-Auto|P/A/S/M|169|Which modes may use Auto ISO.
ISO Step|1/3EV|166|How big each click of ISO is.
Noise Filter|Standard|170|Smooths grain at high ISO. Low keeps more texture.
Low ISO Processing|Drive Priority|171|For bursts at low ISO: keep shooting longer, or put detail first.
Noise Reduction|Auto|172|Cleans up long exposures. Auto works only when the camera is warm, and can double the wait.
#4. Exposure
Flicker Scan|Off|155|Fine-tunes shutter speed so LED signs and screens do not show dark bands.
EV Step|1/3EV|153|How big each click of shutter, aperture and compensation is.
Exposure Shift||154|Makes every photo a touch brighter or darker. Normally left alone.
>ESP|±0
>Center-weighted|±0
>Spot|±0
#5. Metering
Metering|ESP|157|How the camera judges brightness. ESP looks at the whole frame.
Metering during AEL|Auto|159|Which metering to use when you lock exposure.
AEL Auto Reset|No|160|Whether the lock lets go after the shot.
AEL by half-pressing shutter|S-AF Only|161|Half-pressing locks brightness as well as focus.
Metering during burst|Yes|162|Judges brightness again for every frame in a burst.
AF Target Spot Metering|All on|163|With spot metering, measures where your focus target is, not the middle.
#6. Flash
Flash RC Mode|Off|183|Controls separate wireless flashes.
Flash X-Sync.|1/250sec|184|The fastest shutter speed used with normal flash.
Flash Slow Limit|1/60sec|185|The slowest shutter speed the camera picks with flash.
Flash+Exposure Comp.|Off|186|Adds your exposure compensation to the flash as well.
Balanced Flash Metering|Off|187|Balances the subject with the background when using flash.
Flash Mode Settings||181|Red-eye and the timing of the flash.
>Reduce Red-eye|No
>Synchro Settings|First Curtain
#7. Drive Mode
Drive/Self-timer|Single|188|One photo, a burst, a timer or Pro Capture.
Anti-Flicker Shooting|Off|201|Times each shot to the bright moment of flickering indoor lights.
Sequential Shooting Settings||191|How fast each kind of burst runs, and when it stops.
>Sequential|6fps
>Silent Sequential|20fps
>Silent SH1|120fps
>Silent SH2|50fps
>ProCap|20fps · 10 before
>ProCap SH1|120fps · 48 before
>ProCap SH2|50fps · 20 before
Self-timer Settings||193|Which timers show up in the Drive list.
>12 sec|On
>Silent 12 sec|Off
>2 sec|On
>Silent 2 sec|On
>Custom|3 frames · 1sec
>Silent Custom|Off
Anti-Shock Settings||195|A tiny wait after the first shutter movement, so the camera is still.
>Anti-Shock|Off
>Waiting Time|0sec
Silent Settings||196|What is still allowed when the camera is silent.
>Waiting Time|0sec
>Noise Reduction|Off
>Focus beep|Not Allow
>AF Illuminator|Not Allow
>Flash Mode|Not Allow
#8. Image Stabilizer
Image Stabilizer|S-IS Auto|202|Steadies the sensor while you hold the camera. Off when the camera is clamped solid.
Burst Image Stabilizer|Fps Priority|206|In bursts, keep the speed up or steady every frame.
Half-press Image Stabilizer|On|205|Steadies the view while you half-press.
Handheld Assist|Off|207|Draws how much you are moving during a slow shutter. Good practice when you have no tripod.
Lens I.S. Priority|Off|208|For other makers' lenses with their own stabiliser. None of your lenses has one.
@2|Camera 2
#1. Computational Modes
High Res Shot||243|Joins several shots into one very large photo. For still subjects.
>High Res Shot|Off
>Image Quality|HF+RAW
>RAW Recording Bit|12bit
>Waiting Time|0sec
>Flash Charge Time|0sec
Live ND Shooting||247|Like dark glass on the lens, so water and crowds can blur by day. S and M only.
>Live ND Shooting|Off
>ND Number|ND8 (3EV)
>LV Simulation|On
Live GND Shooting||250|Darkens just the sky. You move and turn the line on the screen.
>Live GND Shooting|Off
>GND Number|GND8 (3EV)
>Filter Type|Soft
>Filter Auto Rotate|On
Focus Stacking||254|Joins shots focused at different distances, so more of a close-up is sharp.
>Focus Stacking|Off
>Set number of shots|8
>Set focus differential|5
>Flash Charge Time|0sec
HDR|Off|257|Joins light and dark shots so both sky and shadow keep detail.
Multiple Exposure||259|Lays one photo over another.
>Multiple Exposure|Off
>Auto Gain|Off
>Overlay|Off
#2. Other Shooting Functions
Digital Tele-converter|Off|263|Crops the middle and enlarges it two times.
Interval Shooting||264|Takes a photo every so often, and can build a time-lapse film.
>Interval Shooting|Off
>Number of Frames|100
>Start Waiting Time|00:00:01
>Interval Length|00:00:01
>Interval Mode|Time Priority
>Exposure Smoothing|On
>Time Lapse Movie|Off
>Movie Settings|4K · 10fps
Keystone Comp.|Off|268|Straightens buildings that lean back when you look up.
Fisheye Compensation||270|Straightens the curve of a fisheye lens.
>Fisheye Compensation|Off
>Angle|1
>Underwater Correction|Off
BULB/TIME/COMP Settings||273|Settings for B on the mode dial: long exposures and Live Composite.
>Bulb/Time Focusing|On
>Bulb/Time Timer|8min
>Live Composite Timer|3h
>Bulb/Time Monitor|-7
>Live Bulb|Off
>Live Time|0.5sec
>Composite Settings|1/2sec
#3. Bracketing
AE BKT|Off|275|The same photo, darker and lighter.
WB BKT||277|The same photo, warmer and cooler.
>A-B|Off
>G-M|Off
FL BKT|Off|278|The same photo at different flash strengths.
ISO BKT|Off|279|The same photo at different ISO values.
ART BKT|Off|280|The same photo with several art filters.
Focus BKT||282|A set focused from near to far. You join them later on a computer.
>Focus BKT|Off
>Set number of shots|99
>Set focus differential|5
>Flash Charge Time|0sec
@AF|Autofocus
#1. AF
AF Mode|S-AF|98|S-AF focuses once. C-AF keeps following. MF is by hand.
AF+MF|Off|111|Focus with the camera, then fine-tune with the ring.
Starry Sky AF Setting||117|How the camera hunts for focus on stars.
>AF Priority|Speed
>AF Operation|AF-ON Start/Stop
>Release Priority|Off
AF by half-pressing shutter||113|Whether a half-press focuses. Turn it off only if you focus with your thumb.
>S-AF|Yes
>C-AF/C-AF+TR|Yes
AF-ON in MF mode|No|115|Lets the AF-ON button focus for you while you are in manual focus.
Release Priority||116|Whether the camera may fire before it is sure of focus.
>S-AF|Off
>C-AF/C-AF+TR|On
#2. AF
Subject Detection|Off|118|Finds and follows people, birds, cats and dogs, cars, planes or trains.
Subject Detection C-AF Setting||121|How far it may follow a subject across the frame.
>Photo C-AF Area|All
>Movie C-AF Area|All
>Movie C-AF when no subject|Yes
Subject Detection AF Button||123|Whether each button prefers the subject or your target.
>Shutter button|Subject Priority
>AF-ON|Subject Priority
Eye Detection Frame|On|124|Draws a small box on the eye.
#3. AF
AF Illuminator|On|133|A lamp that helps focus in the dark. Turn it off in quiet places.
AF Area Pointer|On1|134|The green box that shows where the camera focused.
#4. AF
C-AF Sensitivity|±0|126|How quickly focus jumps when the distance changes. Lower ignores things that pass in front.
C-AF Center Priority||125|Prefers the middle of a group of targets.
>Cross|On
>Mid|On
>Large|On
>Custom 1 to 4|Off
AF Limiter||128|Tells the camera which distances to ignore, so it hunts less.
>AF Limiter|Off
>Distance for On1|5.0 - 999.9m
>Distance for On2|10.0 - 999.9m
>Distance for On3|50.0 - 999.9m
>Release Priority|On
AF Scanner|On|130|Lets the lens sweep once through its range when it is lost.
AF Focus Adjustment||131|Fine-tunes focus. The manual says you normally do not need it.
>AF Focus Adjustment|Off
>Fine-tuning Value|±0
#5. Movie AF
Movie AF Mode|C-AF|98|How focus works while filming.
Movie C-AF Speed|±0|127|How fast focus moves in a film.
Movie C-AF Sensitivity|±0|126|How quickly focus reacts in a film.
#6. AF Target Settings & Operations
AF Target Mode Settings||107|Which target sizes appear when you cycle through them.
>All|On
>Single|On
>Cross|On
>Mid|On
>Large|On
>Custom 1 to 4|Off
Orientation Linked AF Target||135|Remembers a different target when you turn the camera upright.
>AF Target Mode|Off
>AF Target Point|Off
AF Target Set Home||137|Your favourite target position, one press away.
>AF Target Mode|All
>AF Target Point|On
AF Target Select Screen Settings||139|What the dials and arrows do while you move the target.
>Dial|Target Mode
>Arrow pad|Position
AF Target Loop Settings||140|Whether the target wraps round at the edge.
>Loop Selection|Off
>Via All|No
AF Targeting Pad|Off|142|Move the target by sliding a finger on the screen while you look through the viewfinder.
#7. MF
MF Assist||143|Help when you focus by hand.
>Magnify|Off
>Peaking|Off
>Focus Indicator|Off
Peaking Settings||145|The coloured edges that show what is sharp.
>Peaking Color|Red
>Highlight Intensity|Normal
>Image Brightness Adj.|Off
Preset MF distance|999.9m|147|A distance the lens jumps to in Preset MF.
MF Clutch|Operative|148|Whether pulling the ring back on some lenses switches to manual focus.
Focus Ring|Counterclockwise|149|Which way the ring turns.
Reset Lens|Off|150|Whether the lens forgets its focus when you switch off.
@Movie|Movie
#1. Basic Settings/Image Quality
Movie Custom Mode||78|C1 to C5 for filming. They are separate from your photo slots.
>C1|OM-Cinema1
>C2|OM-Cinema2
>C3|Recall · Assign · Save Settings · Name
>C4|Recall · Assign · Save Settings · Name
>C5|Recall · Assign · Save Settings · Name
Photo/Movie Separate Settings|Four items|285|Lets photos and films keep their own aperture, shutter, ISO and focus mode.
Video Codec|H.264|216|H.264 plays almost anywhere.
Movie Quality|4K 30p L-8|209|Size and frame rate of films.
S&Q Movie Quality|4K 30p/60 L-8|209|Slow and quick motion.
Movie Flicker Scan|Off|155|Removes bands from LED light in films.
Movie Digital Tele-converter|Off|263|Enlarges the middle 1.4 times.
#2. Picture Mode/WB
Movie Picture Mode|Same as photo|220|The look used for films.
View Assist|Off|242|Makes flat, log footage look normal while you film it.
Movie WB|WB Auto|232|White balance for films.
Movie All WB Compensation||238|Nudges every white balance for films.
>A-B|0
>G-M|0
Movie WB Auto: Keep Warm Color|On|239|Keeps the glow of warm lamps in films.
#3. ISO/Noise Reduction
Movie ISO-A Upper/Default||167|How far Auto ISO may climb in films, in M.
>Upper Limit|12800
>Default|200
Movie ISO-Auto|On|169|Allows Auto ISO in M for films.
Movie Noise Filter|Standard|170|Smooths grain in films.
#4. Image Stabilizer
Movie Image Stabilizer|M-IS1|202|Steadies films using the sensor and a small crop.
Movie IS Level|±0|204|How strongly films are steadied.
#5. Sound Recording/Connection
Sound Recording Settings||287|Microphone level and quality.
>Built-In mic volume|±0
>Plug-in mic volume|±0
>Volume Limiter|On
>Wind Noise Reduction|Off
>Recording Rate|48kHz/16bit
>Plug-in Power|On
>Camera Rec. Volume|Operative
Headphone Volume|8|289|How loud the headphones are.
Time Code Settings||290|Clock stamps for editing with several cameras.
>Time Code Mode|Drop Frame
>Count Up|Rec Run
HDMI Output||291|What is sent to an outside recorder.
>Output Mode|Monitor
>REC Bit|Off
>Time Code|On
#6. Shooting Assist
Center Marker|Off|293|A cross in the middle while filming.
Zebra Pattern Settings||294|Stripes over parts that are too bright.
>Zebra Pattern Settings|Off
>Level 1|80
>Level 2|Off
Red Frame during REC|On|296|A red border so you know it is recording.
Recording Lamp|Low|297|The lamp on the front while filming.
@▶|Playback
#1. File
Print order||320|Makes a list of photos for a print shop to print from the card.
Reset All Images||322|Clears share, protect and rating marks.
Erase All||312|Deletes everything on the card that is not protected. There is no undo.
#2. Operations
Playback Button Function|Protect|332|What the red button does while you look at photos.
Playback Dial Function|Next / Zoom|333|What the dials do while you look at photos.
Magnify Default Setting|Recently|334|How far a photo zooms in first.
Quick Erase|Off|313|Deletes with one press and no question. Safer left Off.
RAW+JPEG Erase|RAW+JPEG|314|Which copy goes when you delete a pair.
RAW+JPEG Share|JPEG|316|Which copy is sent to your phone.
#3. Displays
Rotate pictures|On|335|Turns upright photos upright.
Playback Info Settings|All on|336|Which information screens INFO steps through.
Magnify Info Settings|All on|337|The same, while zoomed in.
Index Settings|25 and Calendar|338|How many small pictures show at once.
Rating Settings|All on|318|Which star ratings you can give.
@⚙|Gear
#1. Operations
Button Settings||340|Give buttons new jobs. Practise it on the Buttons page here.
>Photo Button Function|Fn: Exposure Comp. …
>Movie Button Function|Fn: Exposure Comp. …
>Movie Shutter Function|Off
Dial Settings||353|What the two dials do in each mode, with the Fn lever at 1 and 2.
>Photo Dial Function|P · A · S · M/B
>Movie Dial Function|P · A · S · M
>Loop in Menu Tab|No
>Dial Direction|Dial 1
Fn Lever Settings||357|What the lever round the thumb button does.
>Photo Fn Lever Function|mode2
>Movie Fn Lever Function|mode2
>Fn Lever/Power Lever|Fn
Electronic Zoom Settings||362|Zoom speed for power zoom lenses. None of yours has one.
>Photo Elec. Zoom Speed|Normal
>Movie Elec. Zoom Speed|Normal
#2. Operations
LV Close Up Mode|mode2|363|Whether the zoomed-in view stays while you focus.
Preview Lock|Off|364|Press once or hold, for depth-of-field preview.
Priority Set|No|387|Which answer is highlighted when the camera asks Yes or No.
Menu Cursor Settings||384|Where the menu opens next time.
>Page Cursor Position|Reset
>Menu Start Position|Recently
>Shortcut to B Mode Settings|On
Press-and-hold Time|0.7sec|365|How long a hold counts as a hold. Most are 0.7 seconds, a few are 1.
#3. Live View
LV Mode|Standard|366|Standard shows your exposure and look as you shoot. S-OVF shows a plain, natural view.
Night Vision|Off|367|Brightens the screen in the dark so you can frame.
Frame Rate|Normal|368|High makes moving subjects smoother in the viewfinder.
Art LV Mode|mode1|369|How art filters are shown before you shoot.
Anti-Flicker LV|Off|370|Calms a flickering screen under indoor light.
Selfie Assist|On|371|Mirrors the screen when you turn it to face you.
#4. Information
EVF Style|Style 3|372|The layout of the viewfinder.
Info Settings|Image Only, 1, 2|374|Which screens INFO steps through. The histogram and level live here.
Info by half-pressing shutter|On2|376|What stays on screen while you half-press.
EVF Info Settings|Image Only, 1, 2|377|The same, for the viewfinder.
EVF Half-press Level Gauge|On|378|Shows a level in the viewfinder on a half-press.
Movie Info Settings|Image Only, 1|374|The same, for films.
#5. Grid/Other Displays
Grid Settings||379|Lines on the screen to help you keep level and compose.
>Display Color|Preset 1
>Displayed Grid|Off
EVF Grid Settings||380|Lines in the viewfinder.
>Exclusive for EVF|Off
>Displayed Grid|Off
Movie Grid Settings||379|Lines while filming.
>Exclusive for Movie|Off
>Displayed Grid|Off
CP Button Settings|All on|381|Which modes appear when you hold CP and turn a dial. Untick what you never use.
Multi Function Settings|All but ISO|382|Which jobs a Multi Function button cycles through.
Histogram Settings||383|The levels that count as too bright and too dark.
>Highlight|255
>Shadow|0
@🔧|Wrench
#1. Card/Folder/File
Card Formatting||391|Empties the card completely. Copy your photos off first.
Assign Save Folder|Do not assign|392|Which folder new photos go into.
File Name|Reset|393|Whether file numbers start again on a new card.
Edit Filename||394|Change the letters at the start of file names.
>sRGB|Factory letters
>Adobe RGB|Factory letters
#2. Information Record
Lens Info Settings|Off|395|Details for old lenses that cannot talk to the camera.
dpi Settings|350dpi|397|A print size note in the file. It does not change quality.
Copyright Info.||398|Puts your name in every file. Think first if you share photos and want to stay private.
>Copyright Info.|Off
>Artist Name|empty
>Copyright Name|empty
#3. Monitor/Sound/Connection
Touchscreen Settings|On|400|Turns touch on or off.
Monitor Adjust||401|Brightness and tint of the back screen.
>Brightness|±0
>Color temperature|A0, G0
EVF Adjust||402|Brightness and tint of the viewfinder.
>Brightness|Auto
>Color temperature|A0, G0
Eye Sensor Settings||403|Switches to the viewfinder when you put your eye to it.
>EVF Auto Switch|On
>Behavior when switched|Maintain Screen
>When Monitor is Opened|Inoperative
Focus beep|On|404|The beep when focus locks. Off is kinder to people and birds.
HDMI Settings||405|For showing photos on a TV.
>Output Size|4K
>Output Frame Rate|60p Priority
USB Settings||406|What the camera does when you plug it in. OM Workspace needs MTP.
>USB Mode|Select
>Power Supply from USB|Yes
#4. Wi-Fi/Bluetooth
Airplane Mode|Off|424|Turns all wireless off.
Bluetooth|Off|429|Keeps a link to your phone.
Wireless Shutter Setting||447|For the wireless remote.
Device Connection||426|Pairs the camera with the phone app.
Wi-Fi Settings||428|Passwords and security for the link.
>Power-off Standby|Off
>Connection Security|WPA2/WPA3
>Connection Password|
>Reset Settings|
#5. Battery/Sleep
Battery Status||408|How full and how healthy the battery is.
Movie Battery Display|min|409|Shows minutes left, or percent, while filming.
Backlit LCD|Hold|410|When the screen dims.
Sleep|1min|411|When the camera naps. A half-press wakes it.
Auto Power Off|4h|412|When it switches off by itself.
Quick Sleep Mode||413|Saves battery when you shoot with the viewfinder.
>Quick Sleep Mode|Off
>Backlit LCD|8sec
>Sleep|10sec
#6. Reset/Clock/Language/Others
Reset/Initialize Settings||415|Puts the camera back to factory. Initialize clears everything, so write your slots down first.
>Reset Shooting Settings|
>Initialize All Settings|
Clock Settings||416|Date, time and time zone. Change the zone when you travel.
>Date and time|
>Time Zone|
Language||417|The menu language.
Level Adjust||418|Re-zeroes the level gauge.
Pixel Mapping||419|Checks the sensor for stuck dots. Wait a minute after shooting before you run it.
Firmware Version||420|Shows which firmware the camera and lens have.
Certification||421|Approval marks. Nothing to set.`;
// ===== menu simulator: every page of the camera's menu with its factory value (manual p.493-530), in our own words
const MENU=[];
(()=>{let t,p,it;MENUTXT.split('\n').forEach(l=>{if(!l)return;const c=l[0],a=l.slice(1).split('|');
 if(c==='@'){t={k:a[0],n:a[1],p:[]};MENU.push(t);}else if(c==='#'){p={n:l.slice(1),i:[]};t.p.push(p);}
 else if(c==='>'){it.s.push([a[0],a[1]||'']);}else{const [n,v,pg,d]=l.split('|');it={n,v,pg,d,s:[]};p.i.push(it);}});})();
// starting values for each slot, from the Settings tab: item or "item>line"
const MINE_ALL={'Image Quality':'LF+RAW','Noise Filter':'Low'};
const MINE={
 landscape:{'ISO-A Upper/Default>Upper Limit':'3200'},
 bif:{'ISO-A Upper/Default>Upper Limit':'3200','AF Mode':'C-AF','Subject Detection':'Birds','AF Limiter>AF Limiter':'On','Drive/Self-timer':'ProCap'},
 street:{'ISO-A Upper/Default>Upper Limit':'6400','Subject Detection':'Human','Flicker Scan':'On for LED signs','Silent Settings>AF Illuminator':'Not Allow'},
 macro:{'ISO-A Upper/Default>Upper Limit':'3200','ISO-A Lowest S/S':'1/250','MF Assist>Peaking':'On','Drive/Self-timer':'2 sec','Focus Stacking>Set number of shots':'10','Focus Stacking>Set focus differential':'3'},
 astro:{'Drive/Self-timer':'2 sec','Image Stabilizer':'Off if clamped'}};
const mineOf=k=>MINE[genre][k]||MINE_ALL[k];
let MY=[];try{MY=JSON.parse(localStorage.getItem('om3my')||'[]')}catch(e){}
let mt=0,mp=0,mi=0,msub=-1,msi=0,mask=null,mhit='';
const MALL=()=>[...MENU,{k:'My',n:'My Menu',p:[{n:'My Menu',i:MY.map(n=>mFind(n)).filter(Boolean).map(x=>x.it)}]}];
function mFind(n){for(let a=0;a<MENU.length;a++)for(let b=0;b<MENU[a].p.length;b++){const c=MENU[a].p[b].i.findIndex(x=>x.n===n);if(c>=0)return{a,b,c,it:MENU[a].p[b].i[c]};}return null;}
function mGo(n,line){const f=mFind(n);if(!f)return;mt=f.a;mp=f.b;mi=f.c;msub=line!=null?f.c:-1;msi=line||0;renderMenu();}
function renderMenu(){
 $('#mGenre').textContent=GENRES.find(g=>g.k===genre).c+' '+GENRES.find(g=>g.k===genre).n;
 const T=MALL();mt=Math.min(mt,T.length-1);const tab=T[mt];mp=Math.min(mp,tab.p.length-1);const pg=tab.p[mp];mi=Math.max(0,Math.min(mi,pg.i.length-1));const it=pg.i[mi];if(msub>=0&&(!it||!it.s.length))msub=-1;
 const val=(k,v)=>{const m=mineOf(k);return m&&m!==v?`<span class="mine">${esc(m)}</span>`:`<span>${esc(v)}</span>`;};
 const rows=msub>=0?it.s.map(([n,v],i)=>`<button data-i="${i}" class="${i===msi?'on':''}"><span>${esc(n)}</span>${val(it.n+'>'+n,v)}</button>`)
  :pg.i.map((x,i)=>`<button data-i="${i}" class="${i===mi?'on':''}"><span>${esc(x.n)}</span>${x.s.length?`<span>${x.s.some(s=>{const m=mineOf(x.n+'>'+s[0]);return m&&m!==s[1]})?'<i class="mdot"></i>':''}›</span>`:val(x.n,x.v)}</button>`);
 $('#msim').innerHTML=`<div class="mtop" role="tablist">${T.map((t,i)=>`<button role="tab" aria-selected="${i===mt}" aria-label="${esc(t.n)}" data-t="${i}" class="${i===mt?'on':''}">${t.k==='Movie'?'<svg viewBox="0 0 24 24"><rect x="2" y="7" width="13" height="10" rx="2" fill="currentColor"/><path d="M16 11l6-4v10l-6-4z" fill="currentColor"/></svg>':t.k==='🔧'?'<svg viewBox="0 0 24 24"><path d="M21 6.5a5 5 0 0 1-6.6 4.7L7 18.6A2.2 2.2 0 0 1 3.900 15.500l7.400-7.400A5 5 0 0 1 17.500 3l-3 3 .6 2.900 2.900.6z" fill="currentColor"/></svg>':t.k==='⚙'?'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5.500" fill="none" stroke="currentColor" stroke-width="3.500"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.700 2.700M16.300 16.300L19 19M19 5l-2.700 2.700M7.700 16.300L5 19" stroke="currentColor" stroke-width="2.600"/></svg>':t.k==='▶'?'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 8.500v7l6-3.500z" fill="currentColor"/></svg>':esc(t.k)}</button>`).join('')}</div>
 <div class="mttl"><button data-pg="-1" aria-label="Previous page" ${msub>=0?'hidden':''}>‹</button><b>${esc(msub>=0?it.n:pg.n)}</b><button data-pg="1" aria-label="Next page" ${msub>=0?'hidden':''}>›</button></div>
 <div class="mpips">${msub>=0?'':tab.p.map((_,i)=>`<i class="${i===mp?'on':''}"></i>`).join('')}</div>
 <div class="mrows">${rows.join('')||'<p>Empty, as it is on a new camera. Find a setting you use often and press the red button to keep it here.</p>'}</div>
 <div class="mfoot2"><button data-k="menu">MENU <span>${msub>=0?'Back':''}</span></button><button data-k="rec" class="${it&&MY.includes(it.n)?'on':''}" ${it?'':'disabled'}><i></i>${it&&MY.includes(it.n)?'In My Menu':'My Menu'}</button><button data-k="ok">OK</button></div>`;
 let d='';
 if(it){const k=msub>=0?it.n+'>'+it.s[msi][0]:it.n,f=msub>=0?it.s[msi][1]:it.v,m=mineOf(k);const his=DATA.find(r=>r.func===it.n);const hv=his&&(his[genre]||his.general);
  d=`<h3>${esc(msub>=0?it.s[msi][0]:it.n)}</h3><p>${esc(it.d)}</p><div class="mvals">${f?`<span>Factory <b>${esc(f)}</b></span>`:''}${m&&m!==f?`<span class="mine">Yours <b>${esc(m)}</b></span>`:''}${hv?`<span>McAughtry <b>${esc(hv)}</b></span>`:''}<span>Manual <b>p.${it.pg}</b></span></div><p class="mpath">MENU › ${esc(mt===MENU.length?'My Menu':tab.n)} › ${esc(pg.n)} › ${esc(it.n)}</p>`;}
 $('#mfoot').innerHTML=d;
 $('#mask').innerHTML=mask?`<b>Find: ${esc(mask.n)}</b><span>${mhit||esc(mask.d)}</span>`:mhit;$('#mask').hidden=!mask&&!mhit;$('#mPlay').textContent=mask?'Show me':mhit?'Another one':'Test me: find a setting';
 const on=$('#msim .mrows .on'),box=$('#msim .mrows');if(on&&(on.offsetTop<box.scrollTop||on.offsetTop+on.offsetHeight>box.scrollTop+box.clientHeight))box.scrollTop=on.offsetTop-60;}
function mCheck(){if(!mask||mt===MENU.length)return;const it=MENU[mt].p[mp].i[mi];if(it&&it.n===mask.n){const n=mask.steps;mask=null;mhit=`<b>Found it.</b><span>${n<=8?'That was quick.':'You will get there faster next time.'} ${n} press${n===1?'':'es'}.</span>`;}}
function mKey(k){if(mask)mask.steps++;const T=MALL(),tab=T[mt],pg=tab.p[mp],it=pg.i[mi];
 if(k==='menu'){if(msub>=0)msub=-1;}
 else if(k==='rec'){if(it){MY=MY.includes(it.n)?MY.filter(x=>x!==it.n):[...MY,it.n].slice(0,35);try{localStorage.setItem('om3my',JSON.stringify(MY))}catch(e){}if(mt===MENU.length)msub=-1;}}
 else if(msub>=0){const n=it.s.length;if(k==='up')msi=(msi+n-1)%n;else if(k==='down')msi=(msi+1)%n;else if(k==='left')msub=-1;}
 else if(k==='up')mi=Math.max(0,mi-1);else if(k==='down')mi=Math.min(pg.i.length-1,mi+1);
 else if(k==='left'||k==='right'){const s=k==='right'?1:-1;mp+=s;mi=0;if(mp<0){mt=(mt+T.length-1)%T.length;mp=T[mt].p.length-1;}else if(mp>=tab.p.length){mt=(mt+1)%T.length;mp=0;}}
 else if(k==='tab+'||k==='tab-'){mt=(mt+(k==='tab+'?1:T.length-1))%T.length;mp=0;mi=0;}
 else if(k==='ok'&&it){mCheck();if(it.s.length&&mask===null){msub=mi;msi=0;}else if(it.s.length){msub=mi;msi=0;}}
 renderMenu();}
$('#msim').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;
 if(D.k)return mKey(D.k);if(D.pg)return mKey(D.pg==='1'?'right':'left');
 if(mask)mask.steps++;
 if(D.t!=null){mt=+D.t;mp=0;mi=0;msub=-1;renderMenu();}
 else if(D.i!=null){if(msub>=0){msi=+D.i;renderMenu();}else{const same=mi===+D.i;mi=+D.i;if(mask){mCheck();renderMenu();}else if(same)mKey('ok');else renderMenu();}}});
document.querySelectorAll('#menu .dpad button').forEach(b=>b.onclick=()=>mKey(b.dataset.k));
$('#mPlay').onclick=()=>{if(mask){const n=mask.n;mask=null;mhit='<b>Here it is.</b><span>Look at the path below, then try another.</span>';mGo(n);return;}
 mhit='';const all=MENU.filter(t=>['1','2','AF','⚙'].includes(t.k)).flatMap(t=>t.p.flatMap(p=>p.i));const it=all[Math.floor(Math.random()*all.length)];mask={n:it.n,d:it.d,steps:0};mt=0;mp=0;mi=0;msub=-1;renderMenu();};
$('#mFind').oninput=e=>{const q=e.target.value.trim().toLowerCase();const o=$('#mRes');if(q.length<2){o.innerHTML='';return;}const hits=[];MENU.forEach(t=>t.p.forEach(p=>p.i.forEach(x=>{const li=x.s.findIndex(s=>s[0].toLowerCase().includes(q));const s=x.n.toLowerCase().startsWith(q)?0:x.n.toLowerCase().includes(q)?1:li>=0?2:x.d.toLowerCase().includes(q)?3:9;if(s<9)hits.push([s,x,t,s===2?li:null]);})));
 hits.sort((a,b)=>a[0]-b[0]);o.innerHTML=hits.slice(0,6).map(([,x,t,li])=>`<button data-n="${esc(x.n)}" ${li!=null?`data-l="${li}"`:''}><b>${esc(x.n)}${li!=null?' › '+esc(x.s[li][0]):''}</b><span>${esc(t.n)}</span></button>`).join('')||'<p class="muted" style="font-size:13px;margin:6px 0">Nothing found. Try a shorter word.</p>';};
$('#mRes').onclick=e=>{const b=e.target.closest('button');if(!b)return;mask=null;mhit='';mGo(b.dataset.n,b.dataset.l!=null?+b.dataset.l:null);$('#mRes').innerHTML='';$('#mFind').value='';};
const _r3=render;render=function(){_r3();renderMenu();renderPocket();};

// ===== drills
const SCEN=[
 {s:'Sunset over rocks. The sky is much brighter than the foreground.',slot:'landscape',feat:'Live GND on the CP button, line on the horizon',why:'Live GND darkens only the sky, and it works in A, so you can stay in C1.'},
 {s:'A wide view with flowers right in front of you and hills behind. You want both sharp.',slot:'landscape',feat:'f/8–11, focus about a third of the way in',why:'A smaller aperture gives more depth. Past f/11 everything starts to go soft.'},
 {s:'A hawk circles against a bright white sky.',slot:'bif',feat:'1/2000 s, bird detection, exposure compensation +0.7 to +1',why:'The bright sky fools the meter into making the bird a silhouette. Plus compensation brings it back.'},
 {s:'A heron stands in the shallows and could take off any second.',slot:'bif',feat:'ProCap in Drive, half-press and wait',why:'Frames from before your full press are saved, so the moment is already caught when you react.'},
 {s:'A busy crossing at night, neon everywhere, people walking.',slot:'street',feat:'1/125 s, Auto ISO to 6400, exposure compensation about −1',why:'Minus compensation keeps the colour in the signs. The camera raises ISO to hold your shutter speed.'},
 {s:'Daytime crowd. You want the people to melt into a blur while the buildings stay sharp.',slot:'street',feat:'Live ND, 1/2–1 s, braced on a railing',why:'Live ND cuts the light so a slow shutter works in daylight. It needs S or M, and C3 is saved in S.'},
 {s:'A small carved charm on a table. You want all of it sharp.',slot:'macro',feat:'Focus Stacking, 10 shots, differential 2–3',why:'Nothing is moving, so the camera can take a set at different distances and merge them.'},
 {s:'A bee on a flower, moving all the time.',slot:'macro',feat:'Stacking off, 1/250 s or faster, rock and shoot a burst',why:'Stacking needs a still subject. Set the distance once and move yourself instead.'},
 {s:'Traffic on a long road at night. You want the light trails to build up.',slot:'astro',feat:'Dial to B, Live Comp, camera on something solid',why:'Live Composite only adds new light, so the trails grow while the street stays the same brightness.'},
 {s:'A dark beach, no moon, lots of stars.',slot:'astro',feat:'9mm wide open, 10–15 s, ISO 1600–3200, Starry Sky AF',why:'Longer than about 15 s and the stars start to turn into short lines.'},
];
// [slot, question, answer, three wrong answers, why]
const SETQ=[
 ['landscape','C1 is saved in A. Which do you choose yourself?','The aperture',['The shutter speed','Both','Neither'],'In A you choose how much is sharp and the camera works out the shutter speed.'],
 ['landscape','What is a good starting aperture for a view?','f/5.6–8',['f/1.8','f/16–22','f/2.8'],'It is the sharpest range on your lenses. Past f/11 everything softens.'],
 ['landscape','You want Live ND for silky water, but C1 will not let you. Why?','Live ND works only in S and M',['The ISO is too low','It needs a tripod setting','The lens is not supported'],'Turn the dial to S or M first. Live GND is different: it works in A.'],
 ['bif','Which shutter speed is the starting point for a flying bird?','1/2000 s',['1/250 s','1/60 s','1/500 s'],'It freezes the wings. A perched bird can go down to about 1/1000 s.'],
 ['bif','Which focus mode keeps refocusing as the bird moves?','C-AF',['S-AF','MF','Starry Sky AF'],'C is for continuous.'],
 ['bif','Which Pro Capture setting should you use with your lenses?','ProCap',['ProCap SH2','None of them','Only with the 60mm macro'],'SH2 works only with certain lenses. Plain ProCap runs at up to 20 frames a second with focus following.'],
 ['street','You are in A with Auto ISO. Which setting stops slow shutter speeds blurring people?','ISO-A Lowest S/S',['Flicker Scan','AF Limiter','High ISO noise filter'],'It is the shutter speed where the camera starts raising ISO. Start at 1/250 for people walking.'],
 ['street','Neon at night: which way do you turn exposure compensation?','Down, about −0.7 to −1.3',['Up, about +1','Leave it at 0','Up, about +2'],'A dark street fools the meter into overexposing and the signs lose their colour.'],
 ['street','The screens in the background have dark bands with the silent shutter. What helps?','Flicker Scan',['Live GND','Peaking','Pro Capture'],'It lets you fine-tune the shutter speed until the bands go away.'],
 ['macro','Which of your lenses can do Focus Stacking in the camera?','The 60mm macro and the 12-40 PRO',['All of them','Only the 75mm','The 20mm and 45mm'],'The others can use Focus BKT, and you merge the frames on the Mac.'],
 ['macro','Focus Stacking in the camera: where do you focus?','Just behind the front edge',['On the very back','On the background','It does not matter'],'It takes frames in front of and behind that point. Focus BKT is different: focus on the nearest part.'],
 ['macro','The limiter switch on the 60mm: where for close work?','0.19–0.4 m',['0.4 m–∞','It has no switch','Always 1:1'],'It stops the lens hunting through its whole range.'],
 ['astro','C5 is saved in M. Which dial changes the shutter speed?','The rear dial',['The front dial','The Creative Dial','The Fn lever'],'In M the rear dial is shutter speed and the front dial is aperture.'],
 ['astro','Where is Live Composite?','On B on the mode dial',['On the CP button','In C5','On the Creative Dial'],'Turn the dial to B, then use the rear dial to choose Live Comp.'],
 ['astro','The camera is clamped solid. What do you do with the stabiliser?','Turn it off',['Leave it on Auto','Turn on Pro Capture','Set it to maximum'],'On something solid it can add a small drift of its own.'],
];
const SHUF=a=>a.slice().sort(()=>Math.random()-.5);
function buildCards(){
 const cards=[];const G=k=>GENRES.find(x=>x.k===k);
 const jobs=[...new Set(Object.values(BUTTONS).map(b=>b.all))];
 GENRES.forEach(g=>Object.keys(FACT).filter(k=>btnUsed(k,g.k)&&BTN[g.k][k]!==FACT[k]).forEach(k=>{const id=BTN[g.k][k],a=jobOf(k,id)[1];cards.push({id:`my-${g.k}-${k}-${id}`,t:'buttons',ctx:`${g.c} ${g.n} · your layout`,q:`What does ${/^[a-zA-Z|]/.test(BTNNAME[k])&&k!=='fn'&&k!=='cp'&&k!=='lv'&&k!=='afon'?'the ':''}${BTNNAME[k]} do?`,a,w:SHUF(k==='pad'?['Move the focus target','Swap between two focus setups','Exposure lock']:['ISO','Drive','Magnify','White balance','Subject Detection','Exposure compensation','Peaking'].filter(x=>x!==a)),why:jobOf(k,id)[2]});}));
 Object.entries(BUTTONS).filter(([k])=>!FACT[k]||GENRES.some(g=>BTN[g.k][k]===FACT[k])).forEach(([k,b])=>cards.push({id:`btn-${k}`,t:'buttons',ctx:'As the camera comes',q:`What does ${b.n==='OK'?'OK do while shooting':'the '+b.n+(/pad|lever/.test(b.n)?'':' button')+' do'}?`,a:b.all,w:SHUF(jobs.filter(x=>x!==b.all)),why:typeof b.why==='string'?b.why:'Hold it and turn a dial to pick High Res, Live ND, Live GND, Focus Stacking, HDR or Multiple Exposure.'}));
 ['A','S','M'].forEach(m=>['front','rear'].forEach(d=>{const a=DNAME[DIALS[m][d]];const sl=GENRES.filter(g=>g.mode===m).map(g=>g.c).join(' and ');cards.push({id:`dial-${m}-${d}`,t:'buttons',ctx:`Mode ${m} · ${sl}`,q:`What does the ${d} dial change?`,a,w:['exposure compensation','aperture','shutter speed','ISO'].filter(x=>x!==a),why:DIALS[m].note});}));
 GENRES.forEach(g=>cards.push({id:`mode-${g.k}`,t:'settings',ctx:`${g.c} ${g.n}`,q:'Which mode is this slot saved in?',a:g.mode,w:['P','A','S','M'].filter(x=>x!==g.mode),why:g.intro}));
 SETQ.forEach(([k,q,a,w,why],i)=>cards.push({id:`set-${i}`,t:'settings',ctx:`${G(k).c} ${G(k).n}`,q,a,w,why}));
 const line=s=>`${G(s.slot).c} ${G(s.slot).n} · ${s.feat}`;
 SCEN.forEach((s,i)=>{const w=[];SHUF(SCEN).forEach(x=>{if(x.slot!==s.slot&&!w.some(y=>y.slot===x.slot))w.push(x)});cards.push({id:`sc-${i}`,t:'scenario',ctx:'Scene',q:s.s,a:line(s),w:w.map(line),why:s.why});});
 GLOSS.forEach(([t,d])=>{cards.push({id:`g-${t}`.replace(/\W/g,'_'),t:'terms',ctx:'Term',q:`What is ${t}?`,a:d,w:SHUF(GLOSS.filter(x=>x[0]!==t)).slice(0,3).map(x=>x[1]),why:''});});
 return cards;
}
let CARDS=buildCards();
let prog={};try{prog=JSON.parse(localStorage.getItem('om3drill'))||{}}catch(e){}
let dmode='mixed',cur=null,answered=false;
const saveP=()=>{try{localStorage.setItem('om3drill',JSON.stringify(prog))}catch(e){}};
function pickCard(){
 const now=Date.now();let pool=CARDS.filter(c=>dmode==='mixed'||c.t===dmode);
 const due=pool.filter(c=>!prog[c.id]||prog[c.id].due<=now);
 const src=due.length?due:pool;
 // prefer low box
 src.sort((a,b)=>((prog[a.id]||{box:0}).box-(prog[b.id]||{box:0}).box)||Math.random()-.5);
 return src[Math.floor(Math.random()*Math.min(8,src.length))];
}
function renderDrill(){
 document.querySelectorAll('#dmode button').forEach(b=>b.classList.toggle('on',b.dataset.m===dmode));
 const pool=CARDS.filter(c=>dmode==='mixed'||c.t===dmode);const learned=pool.filter(c=>(prog[c.id]||{}).box>=3).length;const seen=pool.filter(c=>prog[c.id]).length;
 $('#dstats').innerHTML=`<div><b>${pool.length}</b> cards</div><div><b>${seen}</b> seen</div><div><b>${learned}</b> learned</div>`;
 cur=pickCard();answered=false;if(!cur){$('#dcard').innerHTML='<p class="muted">No cards.</p>';return;}
 const opts=[cur.a,...cur.w.slice(0,3)].sort(()=>Math.random()-.5);
 $('#dcard').innerHTML=`<div class="dcard"><div class="dctx">${esc(cur.ctx)}</div><div class="dq">${esc(cur.q)}</div><div class="dopts">${opts.map(o=>`<button data-a="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="dwhy" id="dwhy" style="display:none"></div></div>`;
 $('#dcard').querySelectorAll('.dopts button').forEach(b=>b.onclick=()=>{if(answered)return;answered=true;const ok=b.dataset.a===cur.a;const p=prog[cur.id]||{box:0};p.box=ok?Math.min(5,p.box+1):0;p.due=Date.now()+[0,5,30,120,600,3000][p.box]*60000;prog[cur.id]=p;saveP();
  $('#dcard').querySelectorAll('.dopts button').forEach(x=>{if(x.dataset.a===cur.a)x.classList.add('right');else if(x===b)x.classList.add('wrong')});
  const w=$('#dwhy');w.style.display='block';w.innerHTML=(ok?'<b>Right.</b> ':'<b>Not quite.</b> ')+esc(cur.why||'');});
}
document.querySelectorAll('#dmode button').forEach(b=>b.onclick=()=>{dmode=b.dataset.m;renderDrill();});
$('#dnext').onclick=renderDrill;
$('#dreset').onclick=()=>{prog={};saveP();renderDrill();};

// ===== pocket cards + day one
function renderPocket(){
 $('#pcards').innerHTML=GENRES.map(g=>`<div class="pcard"><div class="ph"><b>${g.c}</b><span>${esc(g.n)}</span></div><dl><dt>Mode</dt><dd>${g.mode} · ${esc(g.iso)}</dd><dt>Start</dt><dd>${esc(g.start)}</dd><dt>Focus</dt><dd>${esc(g.focus)}</dd><dt>Rear dial</dt><dd>${esc(DNAME[DIALS[g.mode].rear])}</dd><dt>Front dial</dt><dd>${esc(DNAME[DIALS[g.mode].front])}</dd>${Object.keys(FACT).filter(k=>k!=='pad'&&btnUsed(k,g.k)&&BTN[g.k][k]!==FACT[k]).map(k=>`<dt>${esc(BTNNAME[k])}</dt><dd>${esc(JOBS[BTN[g.k][k]][1])}</dd>`).join('')}</dl><div style="margin-top:8px;border-top:1px solid var(--line);padding-top:6px">${g.key.map(k=>esc(k)).join('<br>')}</div></div>`).join('');
}
renderMenu();renderDrill();renderPocket();

// ===== exposure simulator (with looks, a Tokyo night scene and your own photo)
const SS=[1/8000,1/4000,1/2000,1/1000,1/500,1/250,1/125,1/60,1/30,1/15,1/8,1/4,1/2,1,2,4,8,15,30,60];
const FN=[1.2,1.4,1.7,1.8,2,2.8,4,5.6,8,11,16,22];
const ISOS=[200,400,800,1600,3200,6400,12800];
const SCENES=[['Sunny beach',15,'coast'],['Bright overcast',12,'coast'],['Open shade',10,'coast'],['Dusk',7,'coast'],['Tokyo neon street, rain',5,'neon'],['Moonlit',1,'coast'],['Your photo',null,'photo']];
const fmtSS=t=>t>=1?t+'s':'1/'+Math.round(1/t);
let sim={mode:'A',ss:7,fn:7,iso:0,auto:true,ec:0,nd:0,gnd:0,scene:0,blink:true,look:-1,mist:false,photoEV:10};
try{const s=JSON.parse(localStorage.getItem('om3sim')||'{}');if(s&&s.fn!=null&&s.v!==2){s.fn=Math.min(FN.length-1,s.fn+(s.fn>=2?1:0));}if(s&&s.v===3)Object.assign(sim,s);sim.v=3;}catch(e){}
const SW_=320;let SH_=213,simBase=null,simKey='';
function simCoast(){
 const H=213,c=mkCanvas(SW_,H),x=c.getContext('2d');const r=rng(3);
 const sky=x.createLinearGradient(0,0,0,H*0.5);sky.addColorStop(0,'#4a86d6');sky.addColorStop(1,'#cfe0f2');x.fillStyle=sky;x.fillRect(0,0,SW_,H*0.5);
 const g=x.createRadialGradient(SW_*0.76,H*0.16,2,SW_*0.76,H*0.16,70);g.addColorStop(0,'rgba(255,250,230,1)');g.addColorStop(.25,'rgba(255,245,210,.9)');g.addColorStop(1,'rgba(255,245,210,0)');x.fillStyle=g;x.fillRect(0,0,SW_,H*0.5);
 x.fillStyle='#8aa6c8';x.beginPath();x.moveTo(0,H*0.5);x.lineTo(SW_*0.3,H*0.38);x.lineTo(SW_*0.55,H*0.5);x.fill();
 const sea=x.createLinearGradient(0,H*0.5,0,H*0.72);sea.addColorStop(0,'#3c93aa');sea.addColorStop(1,'#1f6a80');x.fillStyle=sea;x.fillRect(0,H*0.5,SW_,H*0.22);
 for(let i=0;i<60;i++){x.fillStyle=`rgba(255,255,255,${0.15+r()*0.35})`;x.fillRect(r()*SW_,H*0.52+r()*H*0.18,6+r()*18,1.5);}
 x.fillStyle='#2b2520';x.beginPath();x.moveTo(0,H*0.74);x.quadraticCurveTo(SW_*0.2,H*0.6,SW_*0.42,H*0.74);x.lineTo(SW_*0.42,H);x.lineTo(0,H);x.fill();
 x.fillStyle='#4a3c33';x.beginPath();x.moveTo(SW_*0.1,H*0.8);x.quadraticCurveTo(SW_*0.22,H*0.68,SW_*0.36,H*0.82);x.lineTo(SW_*0.36,H);x.lineTo(SW_*0.1,H);x.fill();
 x.fillStyle='#d8c9a3';x.fillRect(SW_*0.42,H*0.72,SW_*0.58,H*0.28);x.fillStyle='#8e8a84';x.fillRect(SW_*0.7,H*0.76,SW_*0.12,H*0.14);
 return linFromCtx(x,SW_,H);
}
function simBuild(){const pic=SCENES[sim.scene][2];const key=pic+(pic==='neon'&&sim.mist?'+mist':'')+(pic==='photo'?':'+(USERPHOTO?USERPHOTO.src.length:0):'');
 if(key===simKey&&simBase)return;simKey=key;
 if(pic==='photo'&&USERPHOTO){const p=photoLin(SW_);simBase=p.L;SH_=p.h;}
 else if(pic==='neon'){SH_=213;simBase=neonLin(SW_,SH_,sim.mist);}
 else{SH_=213;simBase=simCoast();}}
function sceneEV(){const s=SCENES[sim.scene];return s[2]==='photo'?sim.photoEV:s[1];}
let isoAuto=200,simT=1/125,simN=5.6;
const isoNow=()=>sim.auto?isoAuto:ISOS[sim.iso];
function simEV(){return Math.log2(simN*simN/simT)-Math.log2(isoNow()/100);}
function simExposureOffset(){return sceneEV()-simEV()-sim.nd;}
const ecOn=()=>sim.mode!=='M'||sim.auto;
// what the camera works out for you: shutter speed in A, aperture in S, ISO when it is on Auto (200-6400)
function simSolve(){
 const L=sceneEV()-sim.nd-(ecOn()?sim.ec:0),clampISO=st=>100*Math.pow(2,Math.max(1,Math.min(6,Math.round(st*3)/3)));
 simN=FN[sim.fn];simT=SS[sim.ss];isoAuto=200;const sv=()=>Math.log2(isoNow()/100);
 if(sim.mode==='A'){const tt=()=>simN*simN/Math.pow(2,L+sv());if(sim.auto&&tt()>1/125)isoAuto=clampISO(Math.log2(simN*simN*125)-L);simT=Math.max(1/8000,Math.min(60,Math.pow(2,Math.round(Math.log2(tt())*3)/3)));}
 else if(sim.mode==='S'){const nn=()=>Math.sqrt(simT*Math.pow(2,L+sv()));if(nn()<1.8){simN=1.8;if(sim.auto)isoAuto=clampISO(Math.log2(simN*simN/simT)-L);}simN=Math.max(1.8,Math.min(22,Math.pow(2,Math.round(Math.log2(nn())*6)/6)));}
 else if(sim.auto)isoAuto=clampISO(Math.log2(simN*simN/simT)-L);
}
const near=(n,v)=>n.reduce((p,c)=>Math.abs(Math.log2(c/v))<Math.abs(Math.log2(p/v))?c:p);
const fnLabel=v=>near([1.2,1.4,1.6,1.7,1.8,2,2.2,2.5,2.8,3.2,3.5,4,4.5,5,5.6,6.3,7.1,8,9,10,11,13,14,16,18,20,22],v);
const ssLabel=t=>t>=0.35?near([0.4,0.5,0.6,0.8,1,1.3,1.6,2,2.5,3.2,4,5,6,8,10,13,15,20,25,30,40,50,60],t)+'s':'1/'+near([3,4,5,6,8,10,13,15,20,25,30,40,50,60,80,100,125,160,200,250,320,400,500,640,800,1000,1250,1600,2000,2500,3200,4000,5000,6400,8000],1/t);
const isoLabel=v=>{const n=[200,250,320,400,500,640,800,1000,1250,1600,2000,2500,3200,4000,5000,6400,8000,10000,12800];return n.reduce((p,c)=>Math.abs(Math.log2(c/v))<Math.abs(Math.log2(p/v))?c:p);};
function renderSim(){
 if(SCENES[sim.scene][2]==='photo'&&!USERPHOTO)sim.scene=0;
 simBuild();simSolve();
 const off=simExposureOffset();
 const cv=$('#simLV');const x=cv.getContext('2d');cv.width=SW_;cv.height=SH_;
 const img=x.createImageData(SW_,SH_);const d=img.data,b=simBase;
 const pic=SCENES[sim.scene][2];
 const gain=Math.pow(2,off);const ssT=simT;
 // moving things: the sea at the coast, the traffic in Tokyo
 const band=pic==='coast'?[0.5,0.72]:pic==='neon'?[0.52,0.66]:null;
 const blurAt=pic==='neon'?1/60:1/15;
 const blur=band&&ssT>=blurAt?Math.min(60,Math.round(Math.log2(ssT/blurAt)*7+3)):0;
 const raw=new Uint8Array(SW_*SH_);const LO0=5;
 for(let y=0;y<SH_;y++){const inBand=band&&y>=SH_*band[0]&&y<SH_*band[1];const gndF=sim.gnd?(y<SH_*0.42?1:y<SH_*0.56?1-(y-SH_*0.42)/(SH_*0.14):0):0;const gn=gain*Math.pow(2,-sim.gnd*gndF);
  for(let xx=0;xx<SW_;xx++){const j=(y*SW_+xx)*3,i=(y*SW_+xx)*4;let R=b[j],G=b[j+1],B=b[j+2];
   if(blur&&inBand){let r=0,g=0,bb=0,n=0;for(let k=-blur;k<=blur;k+=3){const xs=Math.min(SW_-1,Math.max(0,xx+k));const q=(y*SW_+xs)*3;r+=b[q];g+=b[q+1];bb+=b[q+2];n++}R=r/n;G=g/n;B=bb/n;}
   d[i]=enc(R*gn);d[i+1]=enc(G*gn);d[i+2]=enc(B*gn);d[i+3]=255;if(d[i]>=254||d[i+1]>=254||d[i+2]>=254)raw[i>>2]=1;else if(0.3*d[i]+0.59*d[i+1]+0.11*d[i+2]<=LO0)raw[i>>2]=2;}}
 // the look is applied to the JPEG, so the live view, histogram and blinkies all show it
 const look=sim.look>=0?RECIPES[sim.look]:null;applyLook(d,prepLook(look));
 const hist=new Uint32Array(64);let clipH=0,clipS=0;
 for(let i=0;i<d.length;i+=4){const L=0.3*d[i]+0.59*d[i+1]+0.11*d[i+2],mx=Math.max(d[i],d[i+1],d[i+2]),mn=Math.min(d[i],d[i+1],d[i+2]);hist[Math.min(63,L/4|0)]++;
  const hot=raw[i>>2]===1,cold=raw[i>>2]===2;if(hot)clipH++;else if(cold)clipS++;
  if(sim.blink&&hot){d[i]=230;d[i+1]=40;d[i+2]=30}else if(sim.blink&&cold){d[i]=40;d[i+1]=90;d[i+2]=220}}
 x.putImageData(img,0,0);
 if(isoNow()>=3200){const n=isoNow()>=12000?0.35:0.18;const r=rng(11);for(let k=0;k<3000;k++){x.fillStyle=`rgba(${r()*255|0},${r()*255|0},${r()*255|0},${n})`;x.fillRect(r()*SW_,r()*SH_,1,1);}}
 const hc=$('#simHist');const hx=hc.getContext('2d');hc.width=256;hc.height=60;hx.clearRect(0,0,256,60);const mx=Math.max(1,...hist);
 hx.fillStyle=getComputedStyle(document.body).getPropertyValue('--ink2');for(let i=0;i<64;i++){const h=hist[i]/mx*56;hx.fillRect(i*4,60-h,3,h);}
 hx.fillStyle=getComputedStyle(document.body).getPropertyValue('--dial');hx.fillRect(250,0,1,60);hx.fillRect(5,0,1,60);
 const meter=Math.max(-3,Math.min(3,off));
 $('#simRead').innerHTML=`<b>${sim.mode}</b> · <b>${ssLabel(simT)}</b> · <b>f/${fnLabel(simN)}</b> · <b>ISO ${sim.auto?isoLabel(isoAuto)+' A':ISOS[sim.iso]}</b>${ecOn()?` · EC ${sim.ec>0?'+':''}${(Math.round(sim.ec*10)/10).toFixed(1)}`:''}${sim.nd?` · ND${Math.pow(2,sim.nd)}`:''}${sim.gnd?` · GND ${sim.gnd}`:''}${look?` · ${esc(look.n)}`:''}`;
 $('#simMeter').innerHTML=`<i></i><span style="left:${(meter+3)/6*100}%"></span>`;
 const total=SW_*SH_;
 $('#simVerdict').textContent=pic==='neon'?
   (clipH>total*0.03?`Neon is blowing out: ${(clipH/total*100).toFixed(1)}% of the frame has lost its colour. Take exposure compensation down until the red warnings leave the signs — about −1 here.`:clipH>total*0.004?'The brightest sign centres are just clipping — fine for neon. Go to −1 if you want every sign to keep its full colour.':off>0.5?'Bright, but the signs are holding. Try −0.7 to −1.3 for the dark, saturated look.':off<-2?'Too dark: the street has gone to black. Bring it up a little.':'Good night exposure: signs keep their colour, the street stays dark.')
  :Math.abs(off)<0.4?'Exposure centred. Push right until highlights just start to blink, then back off a third.':off>0?`${off.toFixed(1)} stops over — ${clipH>total*0.01?'highlights clipping':'headroom left'}. ${ecOn()?'Turn exposure compensation down, or add ND.':'Faster shutter, smaller aperture, lower ISO, or ND.'}`:`${(-off).toFixed(1)} stops under — ${clipS>total*0.02?'shadows blocking':'recoverable'}. ${ecOn()?'Turn exposure compensation up, or take the ND off.':'Slower shutter, wider aperture, or more ISO.'}`;
 $('#simRear').textContent=DIALS[sim.mode].rear;$('#simFront').textContent=DIALS[sim.mode].front;$('#simAuto').classList.toggle('on',sim.auto);
 $('#simModeBtns').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.sm===sim.mode));
 $('#simBlur').textContent=blur?(pic==='neon'?`Traffic streaking at ${ssLabel(ssT)}`:`Water blurring at ${ssLabel(ssT)}`):'';
 $('#simMist').classList.toggle('on',!!sim.mist);$('#simMist').style.display=pic==='neon'?'':'none';
 $('#simScene').value=sim.scene;$('#simLook').value=sim.look;
 try{localStorage.setItem('om3sim',JSON.stringify(sim))}catch(e){}
}
function simFillScenes(){const sc=$('#simScene');sc.innerHTML='';SCENES.forEach(([n,ev,p],i)=>{if(p==='photo'&&!USERPHOTO)return;sc.add(new Option(p==='photo'?n:`${n} (EV ${ev})`,i));});}
function simPhotoReady(){simKey='';simFillScenes();renderSim();}
function simInit(){
 simFillScenes();const sc=$('#simScene');sc.onchange=()=>{sim.scene=+sc.value;renderSim()};
 const lk=$('#simLook');lk.add(new Option('No look (camera natural)',-1));RECIPES.forEach((r,i)=>lk.add(new Option(`${r.n} — ${r.a}`,i)));lk.onchange=()=>{sim.look=+lk.value;renderSim()};
 $('#simModeBtns').querySelectorAll('button').forEach(b=>b.onclick=()=>{sim.mode=b.dataset.sm;renderSim();});
 const nd=$('#simND');[0,3,4,5,6].forEach(s=>nd.add(new Option(s?`ND${Math.pow(2,s)} (${s} st)`:'Live ND off',s)));nd.value=sim.nd;nd.onchange=()=>{sim.nd=+nd.value;renderSim()};
 const gnd=$('#simGND');[0,1,2,3].forEach(s=>gnd.add(new Option(s?`GND ${s} stop`:'Live GND off',s)));gnd.value=sim.gnd;gnd.onchange=()=>{sim.gnd=+gnd.value;renderSim()};
 document.querySelectorAll('#simCtl button[data-d]').forEach(b=>b.onclick=()=>{const [w,dir]=b.dataset.d.split(':');const k=+dir;
  const step=(key,n)=>sim[key]=Math.max(0,Math.min(n-1,sim[key]+k));const job=w==='ec'?'Exp. comp':DIALS[sim.mode][w];
  if(job==='Shutter')step('ss',SS.length);else if(job==='Aperture')step('fn',FN.length);else if(job==='Exp. comp')sim.ec=Math.max(-3,Math.min(3,Math.round((sim.ec+k/3)*3)/3));
  else if(w==='iso'){sim.auto=false;sim.iso=Math.max(0,Math.min(ISOS.length-1,sim.iso+k));}
  renderSim();});
 $('#simAuto').onclick=()=>{sim.auto=!sim.auto;renderSim()};
 $('#simBlink').onclick=()=>{sim.blink=!sim.blink;renderSim()};
 $('#simMist').onclick=()=>{sim.mist=!sim.mist;renderSim()};
 $('#simFile').onchange=e=>loadUserPhoto(e.target.files[0],()=>{sim.photoEV=simEV()+sim.nd+(ecOn()?sim.ec:0);simFillScenes();sim.scene=SCENES.findIndex(s=>s[2]==='photo');onPhotoReady();renderSim();});
 $('#simTokyo').onclick=()=>{const t=RECIPES.findIndex(r=>r.n==='Tokyo Cyberpunk');Object.assign(sim,{mode:'S',auto:true,ss:SS.findIndex(v=>Math.abs(v-1/125)<1e-9),fn:FN.indexOf(1.8),ec:-1,nd:0,gnd:0,scene:SCENES.findIndex(s=>s[2]==='neon'),look:t});$('#simND').value=0;$('#simGND').value=0;renderSim();};
 renderSim();
}
simInit();


// ===== guided setup course
const COURSE=[
 {t:'Module 1 · Out of the box',time:'30 min',steps:[
  ['Charge the battery fully','You can charge it inside the camera with a USB-C cable.',29],
  ['Fit the strap and set the diopter','Look through the viewfinder at the menu text and turn the small dial beside it until the letters are crisp. If the viewfinder is soft, every photo will look soft.',45],
  ['Put the card in and format it','The OM-3 has one card slot. Format the card in the camera, in the Wrench menu. That erases it, so copy anything you want first.',391],
  ['Set date, time, zone and language','In the Wrench menu. Change the zone when you travel, so your photos sort in the right order.',40],
  ['Check the firmware','MENU › Wrench › Firmware. Write the number down.',null],
  ['Open the Super Control Panel','Press OK while shooting. This one screen is where you will change most things.',88],
 ],check:{q:'Which button opens the Super Control Panel?',a:'OK',w:['MENU','INFO','Fn']}},
 {t:'Module 2 · The physical controls',time:'20 min',steps:[
  ['Turn the mode dial to A','Look for the A at the top left of the screen. If the dial does not turn, press the lock in its centre.',50],
  ['Turn the rear dial in A','The aperture number changes and the camera follows with the shutter speed.',60],
  ['Turn the front dial in A','The picture gets brighter or darker. That is exposure compensation. Put it back to 0.',151],
  ['Try S, then M','In S the rear dial changes the shutter speed. In M the rear dial is shutter speed and the front dial is aperture.',64],
  ['Turn the Creative Dial','On the front of the camera. MONO, COLOR, the picture-mode mark, ART and CRT. Put it back where it was.',219],
  ['Hold CP and turn a dial','You will see High Res, Live ND, Live GND, Focus Stacking, HDR and Multiple Exposure go by. Finish on Off.',350],
 ],check:{q:'In A, which dial changes the aperture?',a:'The rear dial',w:['The front dial','The Creative Dial','The Fn lever']}},
 {t:'Module 3 · Check C1 to C5',time:'30 min',steps:[
  ['Turn to each slot and read the letter','C1 should show A, C2 S, C3 S, C4 A, C5 M. If one is different, lesson 13 shows how to change it.',80],
  ['Set up C1','Use the Settings guide, C1 list. Go down it one line at a time.',null],
  ['Save it','Custom Mode › C1 › Assign › Set. If you skip this, the changes are gone when you turn the dial.',78],
  ['Test the save','Turn the dial away and back. Your settings should still be there.',80],
  ['Check RAW + JPEG','The JPEG carries your look. The RAW is your safety net.',null],
  ['Do the same for C2 to C5','One slot per sitting is plenty.',78],
 ],check:{q:'You changed a setting in C1, turned the dial away and back, and it is gone. Why?',a:'It was not saved with Assign › Set',w:['The battery is low','C1 is broken','The card is full']}},
 {t:'Module 4 · First shots',time:'1 hour, outside',steps:[
  ['A with Auto ISO','Dial to A, ISO Auto, ISO-A Lowest S/S at 1/250. Take ten pictures and change only the aperture.',168],
  ['Same subject, two apertures','Once wide open, once at f/8. Compare the backgrounds at home.',60],
  ['C1: a view with sky','Shoot it plain, then hold CP and turn to Live GND. Put the line on the horizon and shoot again.',250],
  ['C2: something that moves','A bird, a dog, a bike. 1/2000 s and C-AF. Follow it before you press and keep following after.',62],
  ['C3: people walking','One at 1/250 s, one at 1/15 s. See which you like.',62],
  ['Look at them with INFO','In playback, press INFO until the histogram shows. Look for brightness piled at the right edge.',301],
 ],check:{q:'You want walking people to blur. What do you change?',a:'A slower shutter speed',w:['A faster shutter speed','A higher ISO','A wider aperture only']}},
 {t:'Module 5 · One long exposure',time:'1 hour, dusk',steps:[
  ['Find something solid','A wall, a railing, a table, or a small tripod. Turn the stabiliser off when the camera is really still.',202],
  ['C5 with the 2-second timer','M, ISO 200, f/8, 4 seconds. The timer stops your finger shaking it.',188],
  ['Adjust and repeat','Too dark: a longer shutter. Signs gone white: a shorter one.',64],
  ['Turn the dial to B','Use the rear dial to choose Live Comp.',70],
  ['Shoot traffic trails','Press once to prepare, press again to start, and once more when you like it.',70],
  ['Turn the dial back to A','So the next picture is not a surprise.',null],
 ],check:{q:'Where do you find Live Composite?',a:'On B on the mode dial',w:['On the CP button','In C5','On the Creative Dial']}},
 {t:'Module 6 · Looks and habits',time:'ongoing',steps:[
  ['Pick one look and stay with it','Use it for a whole day. You learn more from one look for a day than from ten in an hour.',225],
  ['Check the white balance goes with it','Each look needs its own. Slots › In my camera shows which mode and shift to use.',232],
  ['Set the Fn lever','Position 1: S-AF, small target. Position 2: C-AF, large target.',360],
  ['Try one close-up with stacking','C4, 60mm macro, something small that keeps still.',254],
  ['Do ten drill cards a day','For one week. Start with the Buttons ones.',null],
  ['Change one button, if you want to','Only when you keep missing something. Then save the slot again.',339],
 ],check:{q:'You switch to another look in the same slot. What else should you check?',a:'The white balance mode',w:['The date','The card','The lens cap']}},
];
let cp={};try{cp=JSON.parse(localStorage.getItem('om3course')||'{}')}catch(e){}
// 7.34 rewrote most steps: keep the ticks that still mean the same thing, clear the rest once
if(cp._v!==2){const keep=['0-0','0-1','0-2','0-3','0-4','0-5','0-check'];const n={_v:2};keep.forEach(k=>{if(cp[k])n[k]=true});cp=n;try{localStorage.setItem('om3course',JSON.stringify(cp))}catch(e){}}
const saveC=()=>{try{localStorage.setItem('om3course',JSON.stringify(cp))}catch(e){}};
function courseStats(){let done=0,total=0;COURSE.forEach((m,i)=>{m.steps.forEach((s,j)=>{total++;if(cp[`${i}-${j}`])done++});total++;if(cp[`${i}-check`])done++});return{done,total};}
function renderCourse(){
 const el=$('#course');if(!el)return;
 el.innerHTML=COURSE.map((m,i)=>{const mdone=m.steps.every((s,j)=>cp[`${i}-${j}`]);const cdone=cp[`${i}-check`];const open=!cdone&&(i===0||cp[`${i-1}-check`]);
  return `<details ${open?'open':''}><summary><span>${esc(m.t)} <span class="muted" style="font-weight:400;font-size:13px">· ${esc(m.time)}</span></span><span class="muted" style="font-size:12px;font-weight:500">${cdone?'done':m.steps.filter((s,j)=>cp[`${i}-${j}`]).length+'/'+m.steps.length}</span></summary><div class="body">
  ${m.steps.map((s,j)=>`<label class="cstep ${cp[`${i}-${j}`]?'done':''}"><input type="checkbox" data-k="${i}-${j}" ${cp[`${i}-${j}`]?'checked':''}><div><b>${esc(s[0])}</b><span>${esc(s[1])}</span>${s[2]?`<span class="mpg">p.${s[2]}</span>`:''}</div></label>`).join('')}
  <div class="ccheck ${mdone?'':'locked'}"><div class="dctx">Check</div><div class="dq" style="font-size:16px">${esc(m.check.q)}</div>${cdone?`<div class="dwhy"><b>Done.</b> ${esc(m.check.a)}</div>`:mdone?`<div class="dopts">${[m.check.a,...m.check.w].sort(()=>Math.random()-.5).map(o=>`<button data-m="${i}" data-a="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="dwhy" id="cw${i}" style="display:none"></div>`:'<p class="muted" style="font-size:13px">Tick every step to unlock.</p>'}</div>
  </div></details>`}).join('');
 el.querySelectorAll('input[type=checkbox]').forEach(c=>c.onchange=()=>{cp[c.dataset.k]=c.checked;saveC();renderCourse();renderProgress();});
 el.querySelectorAll('.dopts button').forEach(b=>b.onclick=()=>{const m=COURSE[+b.dataset.m];const ok=b.dataset.a===m.check.a;const w=$('#cw'+b.dataset.m);w.style.display='block';if(ok){cp[`${b.dataset.m}-check`]=true;saveC();w.innerHTML='<b>Right.</b> Module complete.';setTimeout(()=>{renderCourse();renderProgress();},600);}else{w.innerHTML='<b>Not quite.</b> Look back at the steps and try again.';b.classList.add('wrong');}});
}
function renderProgress(){
 const {done,total}=courseStats();const pct=Math.round(done/total*100);
 const next=COURSE.findIndex((m,i)=>!cp[`${i}-check`]);
 const el=$('#progress');if(!el)return;
 el.innerHTML=`<div class="pbar"><i style="width:${pct}%"></i></div><div class="prow"><span><b>Setup course</b> · ${pct}% ${next>=0?'· next: '+esc(COURSE[next].t.replace(/Module \d+ · /,'')):'· complete'}</span><button class="btn small" data-s="course">${done?'Continue':'Start'}</button></div>`;
 el.querySelector('button').onclick=()=>showSection('course');
}
$('#courseReset').onclick=()=>{if(confirm('Clear course progress?')){cp={_v:2};saveC();renderCourse();renderProgress();}};
renderCourse();renderProgress();

// ===== accurate camera views (traced from manual p.23-24), tappable
const PARTS={
 mode:{n:'Mode dial (with lock)',p:50,d:'P A S M B and C1–C5. Press the centre lock to turn. Your five setups live on this dial.',map:null},
 rear:{n:'Rear dial',p:57,d:'Under your thumb. Aperture in A, shutter speed in S and M.',map:'rear'},
 front:{n:'Front dial (around the shutter)',p:57,d:'Makes the picture brighter or darker in A and S. Aperture in M.',map:'front'},
 shutter:{n:'Shutter button',p:51,d:'Half-press focuses and reads the light. Full press takes the picture.',map:null},
 fn:{n:'Fn button',p:57,d:'Small button on the top plate behind the shutter.',map:'fn'},
 movie:{n:'Movie (Rec) button',p:73,d:'The red-dot button on the top plate.',map:'rec'},
 power:{n:'ON/OFF lever',p:37,d:'Top left. The photo/video/S&Q dial sits under it.',map:null},
 pvdial:{n:'Photo / Video / S&Q dial',p:49,d:'Keep it on the camera icon for stills.',map:null},
 lv:{n:'|O| (LV) button',p:45,d:'Top left plate.',map:'lv'},
 creative:{n:'Creative Dial',p:219,d:'On the front face below the shutter side. COLOR · MONO · ART · CRT. Your looks live here.',map:null},
 hotshoe:{n:'Hot shoe',p:174,d:'Flash and accessories.',map:null},
 evf:{n:'Viewfinder',p:45,d:'Diopter dial beside it — set this first.',map:null},
 cp:{n:'CP button',p:350,d:'Top right of the back, by the shoulder.',map:'cp'},
 lever:{n:'Fn lever',p:357,d:'Behind the rear dial. Two positions.',map:'lever'},
 afon:{n:'AF-ON button',p:114,d:'Top right of the back. Your thumb lives here.',map:'afon'},
 menu:{n:'MENU button',p:95,d:'Opens the five-tab menu; see the Menu tab in this app.',map:null},
 info:{n:'INFO button',p:97,d:'Cycles display overlays; reaches the colour wheel inside the Creative Dial screens.',map:null},
 pad:{n:'Arrow pad',p:301,d:'Moves the focus target, and moves around the menus.',map:'pad'},
 ok:{n:'OK button',p:88,d:'Opens the Super Control Panel while shooting. Confirms in menus.',map:'ok'},
 erase:{n:'Erase button',p:311,d:'Bottom left of the right-hand cluster.',map:null},
 play:{n:'Playback button',p:301,d:'Bottom right.',map:null},
 monitor:{n:'Monitor (touch)',p:42,d:'Tilts and flips. Touch to place focus.',map:null},
};
function mapLabel(key){if(!key)return'';const g=GENRES.find(x=>x.k===genre);if(key==='rear'||key==='front')return `In ${g.c} (${g.mode}): ${DNAME[DIALS[g.mode][key]]}`;if(!BUTTONS[key])return'';const [l,w]=myJob(key,genre);return `${l}. ${w}`;}
function renderParts(){
 const el=$('#partinfo');if(!el)return;
 const id=el.dataset.id||'afon';const p=PARTS[id];const m=mapLabel(p.map);
 el.innerHTML=`<b>${esc(p.n)}</b> <span class="mpg">p.${p.p}</span><br><span class="muted">${esc(p.d)}</span>${m?`<br><span style="color:var(--dial);font-weight:600">${esc(m)}</span>`:''}`;
 document.querySelectorAll('.hot').forEach(h=>h.classList.toggle('on',h.dataset.id===id));
}
document.querySelectorAll('.hot').forEach(h=>h.addEventListener('click',()=>{$('#partinfo').dataset.id=h.dataset.id;renderParts();}));
const _r4=render;render=function(){_r4();renderParts();};
renderParts();


// ===== backup / restore

let loaded={};try{loaded=JSON.parse(localStorage.getItem('om3loaded'))||{}}catch(e){}
function renderLoaded(){const el=$('#loadedList');if(!el)return;let tot=0,done=0;
 const html=plan.map((s,i)=>{const sl=slotName(i);const rows=[];['color','mono'].forEach(t=>[...s[t]].sort((a,b)=>a.p-b.p).forEach(it=>{const r=findR(it,t);if(!r)return;const key=`${sl}|${t}|${it.p}|${r.n}|${r.a}`;const wb=it.wb||'';const sug=camWB(r.wb)||'';const wbm=wb.split('·')[0].trim();const L=loaded[key+'|L'],W=loaded[key+'|W'];tot+=2;done+=(L?1:0)+(W?1:0);
  rows.push(`<div class="ldrow"><div class="ldhead"><b>${PNAME(t,it.p)}</b> · ${esc(r.n)} <span class="by">${esc(r.a)}</span></div>
  <div class="ldwb">${wb?`WB: <b>${esc(wb)}</b>${it.note?`<br><span class="muted">${esc(it.note)}</span>`:''}`:`No WB in your plan for this look: it uses whatever ${esc(sl)} is set to.${sug?` The recipe\'s own suggestion is <b>${esc(sug)}</b>, but check it doesn\'t clash with the WB the other looks here use.`:''}`}</div>
  <label class="cstep ${L?'done':''}"><input type="checkbox" data-ld="${esc(key)}|L" ${L?'checked':''}><div><b>Profile loaded</b><span>${PNAME(t,it.p)} in ${esc(sl)}</span></div></label>
  <label class="cstep ${W?'done':''}"><input type="checkbox" data-ld="${esc(key)}|W" ${W?'checked':''}><div><b>WB set by hand</b><span>${wb?`${esc(wbm)} with its shift, on ${esc(sl)}`:`Checked ${esc(sl)}\'s WB suits it`}</span></div></label>
  ${rdl(r,'small',1)}</div>`)}));
  const wbMode=w=>{const m=(w||'').split('·')[0].trim();return /custom|cwb|\d{4,5}\s*k/i.test(m)?'Custom':m.split(' ')[0];};const dup=wbClash(s);
  return rows.length?`<div class="ldslot"><h3>${esc(sl)}</h3>${dup?`<p class="partial">Two looks here both need <b>${esc(dup)}</b> white balance, and ${esc(sl)} keeps only one ${dup==='Custom'?'custom Kelvin value':'shift per WB mode'}. Fix it in the slot above first.</p>`:''}${rows.join('')}</div>`:''}).join('');
 el.innerHTML=html||'<p class="muted">Your plan is empty. Press <b>Load recommended plan</b> above, or add looks to the slots.</p>';
 $('#loadedCount').textContent=tot?`${done/2|0} of ${tot/2} looks fully done (${done} of ${tot} ticks)`:'';}
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.ld;if(!k)return;if(e.target.checked)loaded[k]=1;else delete loaded[k];try{localStorage.setItem('om3loaded',JSON.stringify(loaded))}catch(_){}e.target.closest('.cstep').classList.toggle('done',e.target.checked);const c=$('#loadedCount');if(c){const all=[...document.querySelectorAll('#loadedList input[data-ld]')];const d=all.filter(x=>x.checked).length;c.textContent=`${d/2|0} of ${all.length/2} looks fully done (${d} of ${all.length} ticks)`;}});
$('#loadedClear')&&($('#loadedClear').onclick=()=>{if(!confirm('Clear all ticks on this device?'))return;loaded={};try{localStorage.removeItem('om3loaded')}catch(e){}renderLoaded();});
const _rs2=renderSlots;renderSlots=function(){_rs2();renderLoaded();};renderLoaded();


const LENSES=[
 {id:'9',n:'Panasonic Leica DG Summilux 9mm f/1.7',eq:'18mm · ultra-wide · f/1.7 · focuses to 9.5 cm · splash and dust resistant',soon:true,
  slots:['C1','C3','C5'],for:['Tight laneways: Golden Gai, Omoide Yokocho, Nonbei Yokocho','Shrine and station interiors, rainy neon reflections','Skyline at night and stars (C5)','Close-ups with the background in: get within 10–20 cm'],
  set:['Keep it level: wide lenses make buildings lean. Turn on the level gauge (INFO) and hold the camera straight up and down','Astro in C5: manual focus with peaking on a bright star, f/1.7–2, about 10–15 s before stars trail, ISO 1600–3200','Night street: f/1.7–2.8, Auto ISO up to 6400, 1/30 s is easy handheld at this width','Not on OM\'s focus stacking list: use Focus BKT and merge on the Mac']},
 {id:'1240',n:'Olympus M.Zuiko 12-40mm F2.8 PRO',eq:'24–80mm · standard zoom · f/2.8 · focuses to 20 cm · weather sealed',
  slots:['C1','C4'],for:['Your everyday lens and the one to leave on','Landscapes and cityscapes (C1)','Close-ups and in-camera focus stacking (C4) when the 60mm macro is not with you','Daytime street, travel snaps, food'],
  set:['Landscape: f/5.6–8 is its sharpest; f/8–11 for front-to-back','Macro: zoom to 40 mm, as close as it focuses, f/4–5.6; CP › Focus Stacking, 8 shots, differential 3','Night: f/2.8 is a stop slower than the primes, so lean on Live ND or a railing for long shots']},
 {id:'20',n:'Panasonic Lumix G 20mm f/1.7 ASPH',eq:'40mm · normal · f/1.7 · small and light',
  slots:['C3'],for:['Night street and izakaya interiors where you need light','A pocketable "walk all day" lens for Koenji and Akihabara','Natural-looking street scenes, close to how your eye sees'],
  set:['Its autofocus is slower and noisier than the Olympus lenses: use S-AF, not C-AF, and pre-focus for moving subjects','f/1.7–2.8 at night with Auto ISO up to 6400','Not on the focus stacking list: Focus BKT works']},
 {id:'45',n:'Olympus M.Zuiko 45mm F1.8',eq:'90mm · short telephoto · f/1.8 · tiny',
  slots:['C3','A/S/M'],for:['Portraits and people with a soft background','Picking out details: lanterns, shop signs, food on the counter','Street from across the road without being in people\'s faces'],
  set:['Portraits: f/1.8–2.8, face and eye detection on, focus on the near eye','Shutter at least 1/100 s for moving people','Not on the focus stacking list: Focus BKT works']},
 {id:'60',n:'Olympus M.Zuiko 60mm F2.8 Macro',eq:'120mm · macro · f/2.8 · focuses to 19 cm, life size (1:1) · dust and splash proof',
  slots:['C3','C4','A/S/M'],for:['Your true macro lens: the first choice for C4','Small things filling the frame: insects, flower centres, charms, coins, gachapon toys, food texture','In-camera Focus Stacking: this and the 12-40 are your two lenses that do it','Also a sharp short telephoto: street details on C3, portraits on A'],
  set:['Focus limiter switch on the lens: 0.19–0.4 m for close-ups, so it does not hunt; 0.4 m–∞ for portraits and details. Back to 0.19 m–∞ when you finish','For life size, turn the switch to 1:1 (it springs back), then move the camera gently until the subject is sharp. 19 cm is measured from the sensor, so the front of the lens is only about 9 cm away','One shot: f/5.6, f/8 if you need more depth. Focus Stacking: f/4–5.6, 10 shots, differential 2–3','Handheld: 1/250 s or faster, ISO Auto. The stabiliser helps less this close, so brace, or use the Gorillapod and 2-second timer','Moving insects: single shots in a burst. A stack needs a still subject']},
 {id:'75',n:'Olympus M.Zuiko 75mm F1.8',eq:'150mm · telephoto · f/1.8 · very sharp',
  slots:['C2','C3'],for:['Your longest lens: the one for birds and animals in C2 (Ueno Park, the zoo, ponds)','Compressing signs and buildings into layers: Kabukicho, Akihabara streets','Stage performers, festival details, candid portraits from a distance'],
  set:['Birds and animals in C2: 1/1000–1/2000 s, C-AF with subject detection for birds or animals','Handheld still subjects: 1/150 s or faster to be safe','Not on the focus stacking list: Focus BKT works']}
];
const LENS_DAYS=[['Shibuya','9mm for the crossing and Nonbei Yokocho, 12-40 for the rest; 75mm if you want compressed crowd shots'],
 ['Akihabara','12-40 and 20mm; 75mm for stacked signs; 60mm macro for gachapon close-ups'],
 ['Ueno','12-40 all day; 75mm for birds on Shinobazu Pond and the zoo (C2); 60mm macro for flowers and charms (C4)'],
 ['Yasukuni-dori and Kabukicho','9mm and 20mm at night; 75mm for sign compression; Gorillapod for light trails (C3)'],
 ['Koenji','20mm and 45mm: light, quiet, good for people and small bars']];
function renderLenses(){const el=$('#lensList');if(!el)return;
 el.innerHTML=LENSES.map(l=>`<div class="card lens ${l.soon?'soon':''}"><h3>${esc(l.n)} ${l.soon?'<span class="tag">on order</span>':''}</h3><div class="eq">${esc(l.eq)}</div>
 <div class="chips">${['C1','C2','C3','C4','C5','A/S/M'].map(s=>`<span class="chip ${l.slots.includes(s)?'on':''}">${s}${l.slots.includes(s)?' ✓':''}</span>`).join('')}</div>
 <div class="sub">Use it for</div><ul>${l.for.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
 <div class="sub">When you put it on</div><ul>${l.set.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
 $('#lensDays').innerHTML=LENS_DAYS.map(d=>`<div class="lensday"><b>${esc(d[0])}</b><br>${esc(d[1])}</div>`).join('');}
renderLenses();
const lensFor=sl=>LENSES.filter(l=>l.slots.includes(sl)).sort((a,b)=>sl==='C4'?(b.id==='60')-(a.id==='60'):0).map(l=>l.n.replace(/^(Panasonic Leica DG Summilux|Olympus M\.Zuiko|Panasonic Lumix G) /,'').replace(/ (ASPH|PRO)$/,''));
const CAM_DATE='29 Dec 2026';
const CAM_NAMES=['LAND/Chrome','BIF/JerredZ','STREET/Tokyo','MACRO/Portra','NIGHT/K25',''];
const CAM_MODES=['A','S','S','A','M',''];
const CAM_TIPS=['Depth of field: f/8–11 for front-to-back sharp. Silky water or clouds: CP › Live ND (switch to S or M first). Set-ups in the ND tab.',
 'Start around 1/2000. Pro Capture for take-offs.',
 'Light trails and crowd blur: CP › Live ND, ISO 200–800 (not Auto above 800), tripod or a railing. Set-ups in the ND tab.',
 'Focus stacking: CP › Focus Stacking with the 60mm macro or 12-40. Other lenses: Focus BKT. Set-ups in the Focus tab.',
 'Long exposures live here. For Live Composite turn the dial to B. No Live ND needed at full night: just a longer shutter.',''];
let camnames={};try{camnames=JSON.parse(localStorage.getItem('om3camname'))||{}}catch(e){}
let wbset={};try{wbset=JSON.parse(localStorage.getItem('om3wbset'))||{}}catch(e){}
function camMode(w){const m=(w||'').split('·')[0].trim();return /custom|\d{4,5}\s*k/i.test(m)?'Custom':m.split(' ')[0];}
const GUIDE=[{"k": "all", "t": "Every slot", "sub": "Set these once, then save each C slot.", "items": [["Image quality", "RAW + JPEG (L, Fine)", "The JPEG carries your look; the RAW is a safety net while you are still learning the looks and white balance.", null], ["Image stabiliser", "S-IS Auto; off when the camera is clamped solid", "The body stabiliser is doing all the work with your lenses. On a tripod or a tight Gorillapod it can add blur, so switch it off there.", 202], ["ISO Auto upper limit", "6400 for street and night, 3200 elsewhere", "Small sensor noise is easy to live with up to 6400 in JPEG; above that, colour and detail fall off fast.", 167], ["ISO-A Lowest S/S (minimum shutter speed in Auto ISO)", "1/250 s for people walking, 1/125 for slower scenes", "In A, this is where the camera starts raising ISO so people do not blur. At the ISO upper limit the shutter will still go slower.", 168], ["High ISO noise filter", "Low", "Standard smears fine texture; Low keeps grain looking like film, which suits most of your looks.", 170], ["Flicker Scan", "On when shooting LED signs and screens with the silent shutter", "Tokyo LEDs flicker; scanning finds a shutter speed that removes the dark bands.", 155], ["Anti-flicker shooting", "On under fluorescent and LED indoor light", "Times each shot to the light’s brightest moment, so colour and exposure stay even across a burst.", 201], ["AF on the back button", "Optional: AF-ON to focus, shutter to shoot", "Lets you focus once and recompose without the camera refocusing. Worth trying for street and birds.", 114]]}, {"k": "C1", "t": "C1 · Landscape", "sub": "Mode A", "items": [["Aperture", "f/5.6–8 (f/8–11 for front-to-back)", "Sharpest range on your lenses. Past f/11 diffraction softens everything; use Focus BKT instead.", null], ["ISO", "200", "Cleanest files; the scene is not moving, so let the shutter go slow.", 164], ["Focus mode", "S-AF, single small target", "You choose exactly where focus sits.", 98], ["Drive", "Single, or 2-second timer when braced", "No shake from pressing the button.", 188], ["Long exposure noise reduction", "Auto", "When the camera is warm it takes a second, dark frame to remove coloured dots. That doubles the wait.", 172], ["CP modes to reach for", "Live GND for skies; Live ND for water (turn the dial to S or M)", "Live GND works in A. Live ND works only in S and M.", 247]]}, {"k": "C2", "t": "C2 · Birds and wildlife", "sub": "Mode S", "items": [["Shutter speed", "1/2000 s (1/1000 for perched)", "Freezes wings; perched birds can go slower to keep ISO down.", 62], ["Focus mode", "C-AF", "Keeps refocusing as the subject moves.", 98], ["Subject detection", "Birds (or Dogs & Cats for other animals)", "Finds and tracks the eye so you can concentrate on framing.", 118], ["AF target mode", "Large or cluster target", "Gives subject detection room to find the bird.", 104], ["AF limiter", "On, set to the distances you expect", "Stops the lens hunting from close to infinity when it loses the bird.", 128], ["Drive", "ProCap for take-offs, Silent Sequential otherwise", "ProCap keeps frames from before you fully press, so you catch the moment of take-off. The faster SH2 modes only work with certain lenses.", 198], ["Release priority in C-AF", "On", "Takes the shot even if focus is not confirmed; better a slightly soft frame than none.", 116], ["Lens", "75mm (your longest)", "Get closer than you think; crop a little in post.", null]]}, {"k": "C3", "t": "C3 · Street and Tokyo nights", "sub": "Mode S", "items": [["Shutter speed", "1/250 s by day, 1/60–1/125 at night", "Freezes walkers by day; at night 1/60 is enough for people standing still.", 62], ["Focus mode", "S-AF with face and eye detection", "Fast and quiet; the camera picks the face, you pick the moment.", 118], ["ISO", "Auto, up to 6400", "Lets you keep the shutter speed you chose as the light drops.", 167], ["Exposure compensation", "−0.7 to −1.3 at night", "Neon and dark streets fool the meter into overexposing.", 151], ["Shutter type", "Silent (electronic) in shrines, temples and quiet bars", "No click, and no shake. Respect no-photo signs and ask before photographing people in small bars.", 196], ["Flicker Scan", "On for LED signs with the silent shutter", "Removes banding from screens and LED signs.", 155], ["Light trails and crowd blur", "CP › Live ND, ISO 200–800", "Live ND only works in S and M at ISO 800 or lower. Set-ups in the ND tab.", 247]]}, {"k": "C4", "t": "C4 · Macro and close-ups", "sub": "Mode A", "items": [["Lens", "60mm F2.8 Macro, limiter switch at 0.19–0.4 m", "It reaches life size. The switch stops the lens hunting through its whole range. The 12-40 at 40 mm is the stand-in.", null], ["Shutter speed handheld", "1/250 s or faster, ISO Auto up to 3200", "Tiny movements look big this close. In A mode, open the aperture or raise ISO if the shutter drops below this.", null], ["Aperture", "f/4–5.6", "Enough depth for small subjects without diffraction.", null], ["Focus", "S-AF small target, or MF with peaking", "Peaking shows exactly what is sharp.", 145], ["Super Spot AF", "On for tiny subjects", "A smaller target than the smallest normal one.", 109], ["Focus stacking", "CP › Focus Stacking with the 60mm macro or 12-40", "Other lenses: Focus BKT. Set-ups in the Focus tab.", 254], ["Shutter", "Electronic or anti-shock, 2-second timer", "No shutter vibration at close distances.", 195]]}, {"k": "C5", "t": "C5 · Night and astro", "sub": "Mode M", "items": [["Starry Sky AF", "On for stars", "Focuses on stars reliably, which normal AF cannot.", 100], ["Astro exposure", "9mm f/1.7–2, 10–15 s, ISO 1600–3200", "Longer than about 15 s and stars start to trail at this width.", 64], ["Live Composite", "Turn the dial to B: star trails and city light trails", "Adds only new bright light, so the scene does not overexpose.", 70], ["Live Time / Bulb", "For long exposures you watch build", "See the exposure develop on screen and stop when it looks right.", 67], ["Image stabiliser", "Off on the Gorillapod", "Stops the stabiliser adding drift on long exposures.", 202], ["Long exposure noise reduction", "Auto (Off for Live Composite)", "Off avoids doubling the wait between frames.", 172]]}];
// the settings list for one C slot, shared by Slots and Shoot (text comes from the Settings guide)
function slotSet(i){const g=GUIDE.find(x=>x.k==='C'+(i+1));return `<dl class="kv sset"><dt>Shooting mode</dt><dd><b>${CAM_MODES[i]}</b></dd>${g.items.map(([n,v])=>`<dt>${esc(n)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;}
function renderSlotSet(){const i=GENRES.findIndex(x=>x.k===genre),el=$('#wSet');if(!el||i<0)return;$('#wSlot').textContent='C'+(i+1);el.innerHTML=`${slotSet(i)}<p class="muted" style="font-size:12.5px">Lenses: ${esc(lensFor('C'+(i+1)).join(' · '))}. The why for each is in the <a href="#guide">Settings tab</a>.</p>`;}
const _rSet=render;render=function(){_rSet();renderSlotSet();};renderSlotSet();
function renderCam(){const el=$('#camList');if(!el)return;
 el.innerHTML=FULLPLAN.map((s,i)=>{const sl=slotName(i),loaded=i<5;const items=[];['color','mono'].forEach(t=>[...s[t]].sort((a,b)=>a.p-b.p).forEach(it=>{const r=findR(it,t);if(r)items.push({it,t,r})}));
  const wbs=[];items.forEach(({it,t,r})=>{if(!it.wb)return;const n=wbNorm(it.wb);let g=wbs.find(x=>x.n===n);if(!g){g={n,wb:it.wb.replace(/ · Keep Warm Colou?r off/i,''),kw:/Keep Warm/i.test(it.wb),looks:[]};wbs.push(g)}g.looks.push(PNAME(t,it.p))});
  const wbHtml=wbs.map((g,k)=>{const key=sl+'|'+g.n,on=wbset[key];return `<label class="cstep camwb ${on?'done':''}"><input type="checkbox" data-wb="${esc(key)}" ${on?'checked':''}><div><b>${esc(g.wb)}</b><span>For ${esc(g.looks.join(', '))}${g.kw?' · Keep Warm Colour off':''}</span></div></label>`}).join('');
  const rows=items.map(({it,t,r})=>`<details class="lmore camrow"><summary><span><b>${PNAME(t,it.p)}</b> · ${esc(r.n)} <span class="by">${esc(r.a)}</span><br><span class="camwbline">WB ${esc(it.wb?it.wb.split('·')[0].trim()+(it.wb.split('·')[1]?' ·'+it.wb.split('·')[1].replace(/ shift(?= [ABGM]\d)/i,''):''):'— uses whatever '+sl+' is set to')}</span></span></summary>${it.note?`<p class="muted" style="font-size:13px">${esc(it.note)}</p>`:''}<p style="font-size:13.5px"><b>Best for:</b> ${esc((r.best||'').split('. ')[0])}.</p>${lookSettings(r,it)}</details>`).join('');
  const done=wbs.length&&wbs.every(g=>wbset[sl+'|'+g.n]);
  return `<div class="card camslot"><div class="camhead"><h3>${esc(sl)}${i<5?` <input class="camname" data-cn="${i}" maxlength="12" value="${esc(camnames[i]!=null?camnames[i]:CAM_NAMES[i])}" aria-label="Name shown on the camera for ${esc(sl)}" spellcheck="false">`:''}</h3><span class="camstate ${loaded?'':'warn'}">${loaded?`Profiles loaded ${CAM_DATE}`:'Not loaded yet'}</span></div>
  ${i<5?`<p class="cammode">Shooting mode: <b>${CAM_MODES[i]}</b> <span class="muted">— check the letter top left when you turn to ${esc(sl)}</span></p><p class="camtip">${esc(CAM_TIPS[i])}</p><p class="camlens">Lenses: <b>${esc(lensFor(sl).join(' · '))}</b> <a href="#lenses" class="muted">Lenses tab</a></p><details class="lmore" open><summary>Settings to have on ${esc(sl)}</summary>${slotSet(i)}</details>`:''}<div class="camwbbox"><div class="camlbl">White balance to set on ${esc(sl)} ${done?'<span class="ok">✓ done</span>':''}</div>${wbHtml||'<p class="muted">Nothing to set.</p>'}
  ${i<5?`<p class="muted" style="font-size:12.5px;margin:6px 0 0">Then save: MENU › camera tab › 1. Basic Settings/Image Quality › Custom Mode › ${esc(sl)} › Assign › Set.</p>`:`<p class="muted" style="font-size:12.5px;margin:6px 0 0">A/S/M keep what you set, nothing to save.</p>`}</div>
  ${!loaded?`<p class="partial">These four aren't in the camera yet. Load them with Workspace using Latest Setting with the dial on A, or dial them in by hand.</p>`:''}
  <div class="camlooks">${rows}</div></div>`}).join('');
 const all=[...el.querySelectorAll('input[data-wb]')],d=all.filter(x=>x.checked).length;$('#camCount').textContent=`White balance: ${d} of ${all.length} set`;}
document.addEventListener('change',e=>{const n=e.target.dataset&&e.target.dataset.cn;if(n!=null){camnames[n]=e.target.value.trim();try{localStorage.setItem('om3camname',JSON.stringify(camnames))}catch(_){}return;}});
$('#camAll')&&($('#camAll').onclick=()=>{document.querySelectorAll('#camList input[data-wb]').forEach(x=>{wbset[x.dataset.wb]=1});try{localStorage.setItem('om3wbset',JSON.stringify(wbset))}catch(_){}renderCam();});
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.wb;if(!k)return;if(e.target.checked)wbset[k]=1;else delete wbset[k];try{localStorage.setItem('om3wbset',JSON.stringify(wbset))}catch(_){}renderCam();});
renderCam();

function renderGuide(){const el=$('#guideList');if(!el)return;
 el.innerHTML=GUIDE.map(g=>`<div class="card guide"><div class="camhead"><h3>${esc(g.t)}</h3><span class="camstate">${esc(g.sub)}</span></div>
 ${g.items.map(([n,v,w,p])=>`<details class="lmore ndset"><summary><span><b>${esc(n)}</b><br><span class="camwbline">${esc(v)}</span></span></summary><p>${esc(w)}${p?` <span class="muted">Manual p.${p}</span>`:''}</p></details>`).join('')}</div>`).join('');}
renderGuide();
const THANKS=[
 ['David McAughtry','mcaughtry.photo','https://mcaughtry.photo/giant-om-3-settings-spreadsheet/','His OM-3 settings spreadsheet, which the McAughtry tab reads when you import your own copy. Studying it is where this app began.'],
 ['Ian Will','om-recipes.com','https://om-recipes.com','The OM-3 recipe community and the guides on loading looks from a JPEG and through OM Workspace. Many of the looks here were found there.'],
 ['androidfanman','Caduceus for OM-3','https://github.com/androidfanman/caduceus-om3','Open-source film simulations for the OM-3, and the inspiration for per-look white balance. See lesson 12.'],
 ['danielbuechele','Flickr','https://www.flickr.com/photos/danielbuechele/6061409035/','The temple photo in Looks, used under CC BY 2.0 (resized, and recoloured by each look).'],
 ['Rachel Michetti, Stefan van der Walt and SpaceX','scikit-image','https://scikit-image.org/docs/stable/api/skimage.data.html','The coffee, cat and rocket photos in Looks, which they gave away for anyone to use.'],
 ['Ali O\'Keefe','OMTC on Substack','https://omtc.substack.com/p/5-jpeg-recipes-for-the-om-system','OMTC Warm, Cool, Soft, Chrome and Mono.'],
 ['Jerred Z','Megapixel Road','https://www.megapixelroad.com/p/eternal-sun-om-3-jpeg-recipe','Eternal Sunshine, High Noon, Black Glass, Silver and Dust, Static.'],
 ['James Bloomer','Studio Architecture','https://studioarchitecturecom.wordpress.com/2026/04/25/om-3-x-monochrome-film-emulation-profile/','X-Monochrome and Kodachrome 64.'],
 ['Jack Wang','jackwang.com.au','https://jackwang.com.au/blog/om3-zf-bnw','Fuji Classic Chrome and Mono-Crunch.'],
 ['tom jackson','via om-recipes.com','https://om-recipes.com','Velvia 100 / Ilfochrome.'],
 ['Stuart Hyde','via om-recipes.com','https://om-recipes.com','MonoPunch.'],
 ['VideoPic','My Olympus OM-D blog','http://myolympusomd.blogspot.com/p/olympus-pen-f-color-profiles.html','Kodachrome 25 and 64, Portra 160 NC and VC, Velvia 100, Olympus E-1 looks, Everyday Chrome, and the clearest explanation of the colour engine.'],
 ['Giuseppe Ardica','via VideoPic\'s blog','http://myolympusomd.blogspot.com/p/olympus-pen-f-color-profiles.html','City Look.'],
 ['Dave Herring','YouTube','https://www.youtube.com/watch?v=sdNulmXBC8E','Film Chrome Rich.'],
 ['GarethB, BushmanOrig and MPLS Runner','mu-43 forum','https://www.mu-43.com/threads/my-kodachrome-classic-chrome-pen-f-settings-update.92950/','Kodachrome 25 and 64, Kodachrome 25 v2, Muted lifted.'],
 ['decades','mu-43 forum','https://www.mu-43.com/threads/pen-f-classic-chrome.92362/page-2','Classic Chrome spirit.'],
 ['Rob Trek','mu-43 forum','https://www.mu-43.com/threads/om-3-color-profile-4-and-mono-4.126021/','HP5-ish (Mono 4 tweak).'],
 ['ibd','Cameraderie forum','https://cameraderie.org/threads/i-made-a-software-to-find-settings-that-match-the-jpeg-output-between-cameras.56900/','Calibrated Fuji film matches, linked in Further reading.'],
 ['OM System','explore.omsystem.com','https://explore.omsystem.com/us/en/creative-recipes','The OM-3, its manual (every page reference in this app), OM Workspace and the official Creative Recipes.']];
function renderThanks(){const el=$('#thanksList');if(!el)return;el.innerHTML=THANKS.map(([n,s,u,w])=>`<div class="thx"><b>${esc(n)}</b> <a href="${esc(u)}" target="_blank" rel="noopener">${esc(s)}</a><br><span>${esc(w)}</span></div>`).join('');}
renderThanks();
/*sheet*/
(function(){const st=$('#sheetState');if(st)st.textContent=DATA.length?`Imported on this device: ${DATA.length} settings.`:'Not imported on this device yet. The explorer and the menu simulator stay empty until you do. Everything else in the app works without it.';
 const f=$('#sheetFile');if(f)f.onchange=()=>{const file=f.files[0];if(!file)return;const rd=new FileReader();rd.onload=()=>{try{const j=JSON.parse(rd.result);if(!j||j.format!=='om3-sheet-v1'||!Array.isArray(j.rows)||!j.rows.length||!('func' in j.rows[0]))throw 0;localStorage.setItem('om3sheet',JSON.stringify(j));location.reload();}catch(e){alert('That file is not an OM-3 settings file this app can read.');}};rd.readAsText(file);};
 const c=$('#sheetClear');if(c)c.onclick=()=>{if(!confirm('Remove the imported settings from this device?'))return;try{localStorage.removeItem('om3sheet')}catch(e){}location.reload();};})();
const BK_KEYS=['om3fav','om3plan','om3drill','om3course','om3sim','om3genre','om3theme','om3loaded','om3wbset','om3camname','om3mode','om3sheet','om3btns','om3my'];
function bkCollect(){const o={_app:'om3-field-guide',_v:1,_date:new Date().toISOString()};BK_KEYS.forEach(k=>{try{const v=localStorage.getItem(k);if(v!=null)o[k]=v}catch(e){}});return JSON.stringify(o);}
$('#bkExport').onclick=()=>{$('#bkText').value=bkCollect();$('#bkText').select();$('#bkMsg').textContent='Select all, copy, paste into Notes.';};
$('#bkDownload').onclick=()=>{try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([bkCollect()],{type:'application/json'}));a.download='om3-field-guide-backup.json';a.click();$('#bkMsg').textContent='Downloaded.';}catch(e){$('#bkMsg').textContent='Download not available here — use the text instead.';}};
$('#bkImport').onclick=()=>{try{const o=JSON.parse($('#bkText').value);if(o._app!=='om3-field-guide')throw 0;BK_KEYS.forEach(k=>{if(o[k]!=null)localStorage.setItem(k,o[k])});$('#bkMsg').textContent='Restored. Reloading…';setTimeout(()=>location.reload(),600);}catch(e){$('#bkMsg').textContent='That is not a backup from this app.';}};
// ===== keyboard access for tappable things
function keyable(sel){document.querySelectorAll(sel).forEach(el=>{if(!el.hasAttribute('tabindex'))el.setAttribute('tabindex','0');if(!el.hasAttribute('role'))el.setAttribute('role','button');el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click();}});});}
keyable('.hot');keyable('.step[data-s]');
const _rr=renderRecipes;renderRecipes=function(){_rr();keyable('.recipe');};renderRecipes();
const _rs=renderSlots;renderSlots=function(){_rs();keyable('.mini.add');};

// ===== dial-in walkthrough: one setting per screen, laid out like the camera's colour ring
let DI=null;
function diWheel(r,cur){return `<div class="diwheel2">${cur>=0?`<div class="lkcap">Color <i style="background:hsl(${HUES[cur]} 88% 52%)"></i></div>`:''}${wheelSVG(r,{big:1,sel:cur,nums:1})}${cur>=0?`<div class="lkcap">Vivid ${r.c[cur]>0?'+':''}${r.c[cur]}</div>`:''}</div>`;}
function diSteps(r,ctx){
 const f=v=>v==null?'—':(v>0?'+':'')+v;const P=ctx.p?`${r.type==='color'?'COLOR':'MONO'} ${ctx.p}`:r.base;const S=[];
 S.push({t:'Get to the right screen',h:`${r.src&&r.src.includes('om-recipes')?'<p class="muted" style="font-size:13px">From om-recipes.com: you can skip the dialling. Download its <b>Recipe image (.jpg)</b> and load it with OM Workspace — see the om-recipes guide linked in Looks. Then come back for the white balance step, which that route does not copy.</p>':''}<ol class="steps">${ctx.slot?`<li>Turn the <b>mode dial to ${ctx.slot===PASM?'A (or P, S, M)':esc(ctx.slot)}</b>.</li>`:''}<li>Turn the <b>Creative Dial to ${r.type==='color'?'COLOR':'MONO'}</b>.</li><li>Turn the <b>rear dial to ${esc(P)}</b>.</li><li>If it shows a <b>*</b>, press and hold <b>OK</b> to reset it. Only COLOR 1 resets to all zeros; COLOR 2, 3 and 4 reset to their own factory values, so set every number on the next screens, zeros included.</li><li>Press <b>▼</b> to highlight <b>${r.type==='color'?'Color Vivid':'Color Filter'}</b>.${r.type==='color'?' If it says <b>Color All</b>, press <b>INFO</b> once so you change one colour at a time.':''}</li></ol>`});
 if(r.type==='color'){
  S.push({t:'The colour ring',h:`${diWheel(r,-1)}<p>The camera shows these twelve colours as a ring, <b>yellow at the top</b>. The <b>front dial</b> moves around it one colour per click; the <b>rear dial</b> sets the number. The next twelve screens go round the ring clockwise from yellow, one click each. The small colour square beside “Color” on the camera shows which colour you are on.</p><p class="muted" style="font-size:13px">Check the direction with the first click: the square should turn orange. If it turns lime, turn the front dial the other way.</p>`});
  for(let i=0;i<12;i++){const v=r.c[i];S.push({t:`${i+1} of 12 · ${CLOCKNAME[i]}`,h:`${diWheel(r,i)}<p class="dibig">${i===0?'Front dial to the <b>yellow</b> patch at the top':'One click of the front dial to <b>'+esc(CLOCKNAME[i].toLowerCase())+'</b>'} (${i===0?12:i} o\'clock).</p><p class="dibig">Rear dial to <b class="dival">${v>0?'+':''}${v}</b>${v===0?' — check it really says 0; COLOR 2, 3 and 4 start from their own factory values':''}.</p>`});}
 }else{
  S.push({t:'Filter, grain, tone',h:`<p class="dibig">Color Filter: <b class="dival">${esc(r.filter)}</b></p><p class="dibig">Film Grain: <b class="dival">${esc(r.grain)}</b></p><p class="dibig">Monochrome Color: <b class="dival">${esc(r.tone)}</b></p><p class="muted" style="font-size:13px">Move between them with ▲▼; dials change each one.</p>`});
 }
 S.push({t:'Highlight & Shadow',h:`<p>Press <b>▲▼</b> to <b>Highlight & Shadow Control</b>. <b>INFO</b> switches between the three; the dials set each one.</p><p class="dibig">Shadow <b class="dival">${f(r.curve[0])}</b></p><p class="dibig">Midtone <b class="dival">${f(r.curve[1])}</b></p><p class="dibig">Highlight <b class="dival">${f(r.curve[2])}</b></p>`});
 S.push({t:'Shading, sharpness, contrast',h:`<p>Still on the same screen, <b>▲▼</b> to each:</p><p class="dibig">Shading <b class="dival">${f(r.shade)}</b></p><p class="dibig">Sharpness <b class="dival">${f(r.sharp)}</b></p><p class="dibig">Contrast <b class="dival">${f(r.con)}</b></p>`});
 const wb=ctx.wb||camWB(r.wb);
 if(wb)S.push({t:'White balance',h:`<p>Press <b>OK</b> for the Super Control Panel, choose <b>WB</b>.</p><p class="dibig"><b class="dival">${esc(wb)}</b></p><p>Pick the mode first, then press <b>▼</b> for the fine shift: <b>front dial</b> = amber ↔ blue, <b>rear dial</b> = green ↔ magenta.</p><p class="muted" style="font-size:13px">White balance belongs to the dial position, not the look: every look in this slot shares it. Each WB mode keeps its own shift, so set this one now — and switch WB to it whenever you use this look.</p>`});
 S.push({t:'Save it',h:`<p class="dibig">${ctx.slot===PASM?'Nothing to save — P/A/S/M keep what you set.':ctx.slot?`MENU → camera tab → 1. Basic Settings/Image Quality → Custom Mode → <b>${esc(ctx.slot)}</b> → Assign → Set`:'Save it into the C slot you want: MENU → camera tab → 1. Basic Settings/Image Quality → Custom Mode → C# → Assign → Set'}</p><p>To use it later: Creative Dial to <b>${esc(P)}</b>${wb?` and WB <b>${esc(wb.split('·')[0].trim())}</b>`:''}.</p><p class="muted" style="font-size:13px">Take a test shot and check it against the preview in the Looks tab.</p>`});
 return S;}
function diOpen(k,ctx){const r=RECIPES[k];if(!r)return;DI={r,ctx:ctx||{},S:diSteps(r,ctx||{}),i:0};try{DI.i=Math.min(DI.S.length-1,+(localStorage.getItem('om3di:'+r.n+'|'+r.a+'|'+(ctx&&ctx.slot||''))||0))}catch(e){}diRender();$('#dialin').classList.add('on');}
function diRender(){const {r,S,i,ctx}=DI;const st=S[i];
 $('#diHead').innerHTML=`<div class="by">${ctx.slot?esc(ctx.slot)+' · ':''}${esc(ctx.p?(r.type==='color'?'COLOR ':'MONO ')+ctx.p:r.base)} · ${esc(r.a)}</div><div style="font-size:20px;font-weight:600;letter-spacing:-.01em;margin-top:2px">${esc(r.n)}</div>`;
 $('#diBar').style.width=((i+1)/S.length*100)+'%';$('#diStep').textContent=`${i+1}/${S.length} · ${st.t}`;$('#diBody').innerHTML=st.h;
 $('#diPrev').disabled=i===0;$('#diNext').textContent=i===S.length-1?'Done':'Next';
 try{localStorage.setItem('om3di:'+r.n+'|'+r.a+'|'+(ctx.slot||''),String(i))}catch(e){}}
$('#diPrev').onclick=()=>{if(DI.i>0){DI.i--;diRender();}};
$('#diNext').onclick=()=>{if(DI.i<DI.S.length-1){DI.i++;diRender();}else{try{localStorage.removeItem('om3di:'+DI.r.n+'|'+DI.r.a+'|'+(DI.ctx.slot||''))}catch(e){}$('#dialin').classList.remove('on');}};
$('#diClose').onclick=()=>$('#dialin').classList.remove('on');
document.addEventListener('keydown',e=>{if(!$('#dialin').classList.contains('on'))return;if(e.key==='ArrowRight')$('#diNext').click();else if(e.key==='ArrowLeft')$('#diPrev').click();else if(e.key==='Escape')$('#diClose').click();});
// buttons under the slot checklist
const _pb=$('#planBtn').onclick;$('#planBtn').onclick=()=>{_pb();const items=[];plan.forEach((s,si)=>['color','mono'].forEach(t=>[...s[t]].sort((a,b)=>a.p-b.p).forEach(it=>{const k=RECIPES.findIndex(x=>x.n===it.n&&x.type===t&&(!it.a||x.a===it.a));if(k>=0)items.push({k,slot:slotName(si),p:it.p,wb:it.wb,t})})));
 if(!items.length)return;window._diItems=items;
 $('#planOut').insertAdjacentHTML('afterbegin',`<h3 style="margin-top:0">Dial in with the camera in hand</h3><p class="muted" style="font-size:13px">One setting per screen, in the order the camera shows them. It remembers where you got to.</p><div class="dilist">${items.map((x,j)=>`<button class="btn" data-j="${j}">${x.slot} · ${x.t==='color'?'COLOR':'MONO'} ${x.p} · ${esc(RECIPES[x.k].n)}</button>`).join('')}</div><h3>Or the whole checklist</h3>`);
 $('#planOut').querySelectorAll('.dilist button').forEach(b=>b.onclick=()=>{const x=window._diItems[+b.dataset.j];diOpen(x.k,{slot:x.slot,p:x.p,wb:x.wb});});};

renderGloss();renderSlots();render();openLook(Math.max(0,RECIPES.findIndex(r=>r.n==='Fuji Classic Chrome')));

const MODES={field:['planner','workflow','guide','lenses','focus','nd'],learn:['overview','buttons','sims','settings','course','sim','menu','drills','learn','thanks']};
let uiMode=(()=>{try{const m=localStorage.getItem('om3mode');if(m)return m;return localStorage.getItem('om3wbset')||localStorage.getItem('om3plan')?'field':'learn'}catch(e){return 'learn'}})();
function setMode(m,keep){uiMode=m;try{localStorage.setItem('om3mode',m)}catch(e){}
 const t=document.getElementById('tabs');const order=MODES[m];
 [...t.querySelectorAll('a[data-s]')].forEach(a=>{const i=order.indexOf(a.dataset.s);a.classList.toggle('hide',i<0);a.style.order=i<0?99:i+1;});
 document.querySelectorAll('.modesw button').forEach(b=>{b.classList.toggle('on',b.dataset.m===m);b.setAttribute('aria-pressed',b.dataset.m===m);});
 document.getElementById('modeHint').textContent=m==='field'?'For when you are out shooting':'For learning and setting up';
 if(!keep){const cur=document.querySelector('section.on');if(!cur||!order.includes(cur.id))showSection(order[0]);}}
document.getElementById('modesw').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setMode(b.dataset.m);});
const _ss=showSection;showSection=function(s){const m=MODES.field.includes(s)?'field':'learn';if(m!==uiMode)setMode(m,true);_ss(s);};
const h2=location.hash.replace('#','');showSection(['overview','buttons','workflow','sims','planner','lenses','focus','guide','thanks','settings','nd','course','sim','menu','drills','learn'].includes(h2)?h2:MODES[uiMode][0]);
// ---- updates: register the service worker, then check version.json and refresh ourselves if we are behind
// ===== Button Function practice screen
let bSel='fn',bOpen=false,bPick=null;
const BPT={fn:['top',96,46],rec:['top',84,42],lv:['top',24,46],cp:['back',86,30],afon:['back',119,34],pad:['back',104,66],right:['back',114,66],down:['back',104,76],lfn:['lens',38,24]};
function bDraw(sel){const [v,px,py]=BPT[sel],row=BTNROWS.findIndex(r=>r[0]===sel);const ry=18+row*36,oy={back:62,top:112,lens:90}[v];
 const L='stroke="currentColor" fill="none" stroke-width="1"';
 const art={
 back:`<rect x="6" y="20" width="126" height="80" rx="8" ${L}/><path d="M44 20v-8h34v8" ${L}/><rect x="14" y="28" width="60" height="58" rx="2" ${L}/><rect x="80" y="26" width="12" height="7" rx="2" ${L}/><circle cx="119" cy="34" r="6" ${L}/><path d="M97 30h10" ${L}/><rect x="80" y="44" width="16" height="6" rx="2" ${L}/><rect x="112" y="44" width="14" height="6" rx="2" ${L}/><circle cx="104" cy="66" r="13" ${L}/><circle cx="104" cy="66" r="5" ${L}/><circle cx="84" cy="90" r="4" ${L}/><circle cx="124" cy="90" r="4" ${L}/>`,
 top:`<path d="M6 60v-26a6 6 0 0 1 6-6h32l6-12h36l6 12h34a6 6 0 0 1 6 6v26z" ${L}/><circle cx="14" cy="42" r="5" ${L}/><circle cx="24" cy="46" r="3" ${L}/><circle cx="92" cy="36" r="6" ${L}/><circle cx="117" cy="40" r="9" ${L}/><circle cx="84" cy="42" r="3" ${L}/><circle cx="96" cy="46" r="3" ${L}/><circle cx="111" cy="54" r="5" ${L}/>`,
 lens:`<rect x="20" y="4" width="98" height="66" rx="5" ${L}/><path d="M34 4v66M54 4v66M88 4v66M104 4v66" ${L}/><circle cx="44" cy="24" r="4" ${L}/>`}[v];
 const X=px+(v==='lens'?6:0),Y=py+oy;
 return `<svg viewBox="0 0 140 324" preserveAspectRatio="xMaxYMid meet" aria-hidden="true"><g transform="translate(0 ${oy})">${art}</g><path d="M${X} ${Y}V${ry>Y?Math.max(Y,ry-6):Math.min(Y,ry+6)}Q${X} ${ry} ${Math.min(X+6,139)} ${ry}H140" stroke="#fff" fill="none" stroke-width="1.6"/><circle cx="${X}" cy="${Y}" r="4.5" fill="var(--bhot)"/><text x="70" y="314" text-anchor="middle" font-size="9" fill="currentColor">${{back:'back',top:'top, as you hold it',lens:'12-40 PRO lens'}[v]}</text></svg>`;}
function bJobs(k){return k==='pad'?[['',Object.keys(PADJOBS)]]:[...new Set(Object.values(JOBS).map(j=>j[3]))].map(gr=>[gr,Object.keys(JOBS).filter(id=>JOBS[id][3]===gr&&(!JOBS[id][4]||JOBS[id][4].includes(k)))]).filter(x=>x[1].length);}
function renderBtnFn(){const el=$('#bscreen');if(!el)return;const g=genre,G=GENRES.find(x=>x.k===g);if(!btnUsed(bSel,g)){bSel='pad';bOpen=false;}
 const foot=(ok)=>`<div class="bft"><button data-b="menu">↶ MENU</button><button data-b="ok">${ok} OK</button></div>`;
 if(!bOpen){
  el.innerHTML=`<div class="bhd">${G.c} · Button Function</div><div class="bmain"><div class="bart">${bDraw(bSel)}</div><div class="blist">${BTNROWS.map(([k,l])=>{const u=btnUsed(k,g);return `<button data-row="${k}" class="${k===bSel?'on':''}" ${u?'':'disabled'} aria-label="${esc(BTNNAME[k])}: ${esc(u?jobOf(k,BTN[g][k])[1]:'not in use')}"><b>${l}</b><span class="${u&&btnChanged(k,g)&&BTN[g][k]!==FACT[k]?'ch':''}">${u?esc(jobOf(k,BTN[g][k])[0]):'—'}</span></button>`}).join('')}</div></div>${foot('Change')}`;
 }else{
  const j=jobOf(bSel,bPick);
  el.innerHTML=`<div class="bhd">${esc(BTNNAME[bSel])} : ${esc(j[1])}</div><div class="bgrid" tabindex="-1">${bJobs(bSel).map(([gr,ids])=>`${gr?`<h5>${esc(gr)}</h5>`:''}<div>${ids.map(id=>`<button data-job="${id}" class="${id===bPick?'on':''}${id===BTN[g][bSel]?' cur':''}" aria-label="${esc(jobOf(bSel,id)[1])}">${esc(jobOf(bSel,id)[0])}</button>`).join('')}</div>`).join('')}</div><p class="bdesc">${esc(j[2])}</p>${foot('Set')}`;
 }
 el.querySelectorAll('[data-row]').forEach(b=>b.onclick=()=>{const k=b.dataset.row;if(k===bSel)bGo();else{bSel=k;renderBtnFn();}});
 el.querySelectorAll('[data-job]').forEach(b=>b.onclick=()=>{const t=$('#bscreen .bgrid').scrollTop;if(b.dataset.job===bPick)return bGo();bPick=b.dataset.job;renderBtnFn();$('#bscreen .bgrid').scrollTop=t;});
 el.querySelector('[data-b=menu]').onclick=()=>{bOpen=false;renderBtnFn();};
 el.querySelector('[data-b=ok]').onclick=bGo;
 const mine=Object.keys(FACT).some(k=>BTN[g][k]!==FACT[k]);
 $('#bsteps').innerHTML=mine?`<ol class="steps"><li>Turn the camera's dial to <b>${G.c}</b>.</li><li>MENU › Gear › 1. Operations › Button Settings › Button Function (the one with the photo camera icon).</li>${Object.keys(FACT).filter(k=>btnUsed(k,g)&&(BTN[g][k]!==FACT[k])).map(k=>`<li>${k==='lfn'?'The lens button':k==='pad'?'<b>Arrow pad</b> (do this before the arrows)':`<b>${esc(BTNNAME[k])}</b>`}: choose <b>${esc(jobOf(k,BTN[g][k])[1])}</b>.</li>`).join('')}<li>Save it: MENU › Camera 1 › 1. Basic Settings/Image Quality › Custom Mode › ${G.c} › Assign › Set. Without this the buttons go back when you turn the dial.</li></ol>`:'<p class="muted" style="font-size:14px">This slot is still set the way the camera comes. Change a button above, or start from the suggested layout, and the steps for your camera appear here.</p>';
 $('#bstepsH').textContent=`Put it on the camera · ${G.c}`;
}
function bChanged(){saveBtn();CARDS=buildCards();render();renderDrill();}
function bGo(){if(!bOpen){bPick=BTN[genre][bSel];bOpen=true;renderBtnFn();const c=$('#bscreen .bgrid .on');if(c){const w=$('#bscreen .bgrid');w.scrollTop=c.offsetTop-w.offsetTop-60;}return;}
 BTN[genre][bSel]=bPick;bOpen=false;bChanged();}
$('#bIdea').onclick=()=>{if(!confirm('Replace this slot\'s layout in the app with the suggested one?'))return;BTN[genre]=ideaFor(genre);bOpen=false;bChanged();};
$('#bAll').onclick=()=>{const c=GENRES.find(x=>x.k===genre).c;if(!confirm(`Copy ${c}'s layout to all five slots in the app?`))return;GENRES.forEach(x=>{BTN[x.k]={...BTN[genre]}});bChanged();};
$('#bFact').onclick=()=>{if(!confirm('Put this slot back to how the camera comes?'))return;BTN[genre]={...FACT};bOpen=false;bChanged();};
const _rBtn=render;render=function(){bOpen=false;_rBtn();renderBtnFn();};renderBtnFn();
const APP_V='7.36';
async function selfUpdate(manual){
 try{if('serviceWorker' in navigator){for(const r of await navigator.serviceWorker.getRegistrations())await r.unregister();}}catch(e){}
 try{for(const k of await caches.keys())await caches.delete(k);}catch(e){}
 location.replace(location.pathname+'?fresh='+Date.now());
}
async function checkUpdate(manual){
 const msg=t=>['updMsg','mUpdMsg'].forEach(k=>{const el=document.getElementById(k);if(el)el.textContent=t;});
 if(!location.protocol.startsWith('http')){if(manual)msg('Updates only apply to the installed app.');return;}
 let live=null;try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});live=(await r.json()).v;}catch(e){}
 if(!live){if(manual)msg('Could not reach the site — are you offline?');return;}
 if(live===APP_V){if(manual)msg('You are on the latest version (v'+APP_V+').');try{sessionStorage.removeItem('om3upd')}catch(e){}return;}
 let tried=null;try{tried=sessionStorage.getItem('om3upd')}catch(e){}
 if(tried===live&&!manual){msg('Version '+live+' is out but did not load. Tap Check for updates, or reinstall the app.');return;}
 try{sessionStorage.setItem('om3upd',live)}catch(e){}
 msg('Updating to v'+live+'…');selfUpdate(manual);
}
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{try{r.update()}catch(e){}}).catch(()=>{});}
setTimeout(()=>checkUpdate(false),1500);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkUpdate(false);});
{const b=document.getElementById('updBtn');if(b)b.onclick=()=>checkUpdate(true);}
// top menu
{const mb=$('#menuBtn'),mn=$('#topMenu');const open=o=>{mn.hidden=!o;mb.setAttribute('aria-expanded',o);if(o){const q=mb.getBoundingClientRect();mn.style.top=(q.bottom+6)+'px';mn.style.left=Math.max(8,Math.min(q.right-250,window.innerWidth-258))+'px';$('#mUpdMsg').textContent='You have v'+APP_V;}};
 mb.onclick=()=>open(mn.hidden);
 document.addEventListener('click',e=>{if(!mn.hidden&&!mn.contains(e.target)&&!mb.contains(e.target))open(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mn.hidden){open(false);mb.focus();}});
 window.addEventListener('resize',()=>open(false));
 $('#mUpd').onclick=()=>{$('#mUpdMsg').textContent='Checking…';checkUpdate(true);};
 $('#mBack').onclick=()=>{open(false);showSection('learn');$('#bkH').scrollIntoView();};
 $('#mThanks').onclick=()=>{open(false);showSection('thanks');};}

try{document.getElementById('ver').textContent='v'+APP_V}catch(e){}

document.addEventListener('click',e=>{const l=e.target.closest('main a[href^="#"]');if(!l)return;const id=l.getAttribute('href').slice(1);if(document.getElementById(id)&&document.getElementById(id).tagName==='SECTION'){e.preventDefault();showSection(id);}});

setMode(uiMode,true);{const c=document.querySelector('section.on');if(c){const m=MODES.field.includes(c.id)?'field':'learn';if(m!==uiMode)setMode(m,true);}}
