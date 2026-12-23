// Main portfolio content. Use an asset's filename without the .webp extension for photos.
// Keep project ids stable so saved links continue to work.
window.PORTFOLIO = {
  name: 'Max Zhang',
  email: 'Shengzhe.Zhang@tufts.edu',
  linkedin: 'https://www.linkedin.com/in/shengzhemaxzhang/',
  resume: 'docs/Max_Zhang_Resume.pdf',
  school: 'Tufts University',
  intro: 'I’m a mechanical engineering student with a minor in AI Development. I design parts in SolidWorks, machine them, and test what I build.',
  featured: ['lift', 'dow', 'embosser', 'gantry', 'lure'],
  more: ['comsol', 'cookie', 'desktop'],
  projects: [
    {
      id:'lift', title:'High-force mechanical lift', category:'Machine design', date:'Fall 2026',
      context:'ME 41 · Engineering Design II', team:'Team project',
      summary:'I machined the plates for a lift that turned 30 lbf of input into 1,350 lbf of output.',
      opening:'We designed and built a mechanical lift to generate 1,500 lbf from a 30 lbf input.',
      role:'I helped design the lever, made all the engineering drawings, machined the structural plates, modified the mounting brackets, and helped assemble and test the lift. We purchased the bevel gears and lead screw online.',
      facts:[['30 lbf','Input force'],['1,350 lbf','Measured output'],['45:1','Mechanical advantage']],
      cover:'lift-test', alt:'The machined lift assembly mounted under the Instron test head',
      gallery:[
        ['lift-cad','SolidWorks assembly.'],
        ['lift-test','Lift mounted in the Instron testing machine.'],
        ['lift-plate','A structural plate I drilled and machined.'],
        ['lift-components','Fitting the shaft supports to the base.'],
        ['lift-rig','A wider view of the completed lift mounted in the test machine.']
      ],
      video:['lift-demo.mp4','Highlights from the Instron load test (edited, 1.25× speed).','lift-poster.jpg'],
      story:[
        ['Mechanism','A hanging weight rotates the lever and horizontal shaft. Bevel gears redirect the rotation by 90°, driving the lead screw and lifting the plate.'],
        ['Testing and results','The shaft collar slipped during the first test, so we drilled through the collar and shaft and pinned them together. The lift produced 1,350 lbf on the second run, 100 lbf below our minimum target. Gear and shaft wear suggested friction and misalignment contributed to the losses.']
      ]
    },
    {
      id:'dow', title:'Reliability tools at Dow', category:'Reliability engineering', date:'Summer 2026',
      context:'Dow · Midland, Michigan', team:'Engineering internship',
      summary:'I built an interactive operator troubleshooting guide and standardized 260 pump investigations for AI-assisted search.',
      opening:'During my reliability engineering internship at Dow, I built two tools to help operators troubleshoot equipment and engineers find previous investigations.',
      role:'I developed an Excel troubleshooting guide, standardized pump root cause investigations (RCIs), and built a Microsoft Copilot agent. I worked with more than 30 operators and engineers to gather feedback and created training materials.',
      facts:[['260','Pump investigations standardized'],['21','Equipment types covered'],['162','Troubleshooting paths']],
      cover:'dow', alt:'Max in a yellow hard hat between two pipes at the Dow site in Midland',
      gallery:[
        ['dow','During my reliability engineering internship in Midland, Michigan.']
      ],
      dowProjects:[
        {
          title:'Operator troubleshooting guide',
          intro:'I built an interactive Excel guide covering 21 equipment types, including pumps, valves, instrumentation, and steam systems. Operators could select their equipment and symptoms to find relevant troubleshooting guidance.',
          detail:'I researched failure modes, reviewed existing documentation, and met with operators and engineers to refine the guide. The final version contained 162 troubleshooting paths and was completed by the end of my internship.'
        },
        {
          title:'AI-assisted root cause investigation database',
          intro:'I standardized 260 historical pump RCIs and organized them in a searchable SharePoint library. I then built a Microsoft Copilot agent that could retrieve relevant past investigations, root causes, and recommendations.'
        }
      ]
    },
    {
      id:'embosser', title:'Motorized cam embosser', category:'Mechanism design', date:'Spring 2026',
      context:'ME 40 · Engineering Design', team:'Two-person team',
      summary:'I led the mechanical design of a cam press that stamps foil every cycle, with two interchangeable dies.',
      opening:'We built a motorized press that repeatedly embosses foil using a rotating cam and two interchangeable dies.',
      role:'I led the mechanical design, designed both interchangeable dies, and did much of the 3D printing and laser cutting. My teammate and I selected a 4:1 gear reduction to drive the cam.',
      cover:'embosser',alt:'Wooden cam embosser with a laser-cut enclosure and red printed die',
      gallery:[
        ['embosser','The laser-cut frame, side-mounted motor, and printed die.'],
        ['embosser-exploded','Exploded view of the frame, cam, and die assembly.'],
        ['embosser-closeup','The cam and vertical guide above the die.']
      ],
      video:['embosser-demo.mp4','The motor drives the gear train while the cam lowers and releases the die.','embosser-poster.jpg'],
      story:[
        ['Drive mechanism','We used a 4:1 gear reduction to slow the motor output and increase the torque available to the cam.'],
        ['Changing the pattern','The frame keeps the press aligned as the cam rotates. I made two interchangeable dies so we could change the embossed pattern while keeping the same motor, gearing, and frame.']
      ],
      document:['docs/cam-embosser.pdf','Assembly drawing']
    },
    {
      id:'gantry',title:'Rail-mounted gantry robot',category:'Mechatronics',date:'Fall 2026',
      context:'ME 30 · Electronics & Controls',team:'Team project',
      summary:'I built most of the robot and integrated the load cell. Our robot completed the obstacle course.',
      opening:'We built a robot to carry a suspended payload along an overhead rail through an obstacle course.',
      role:'I built most of the robot, wired and tested the load cell, and helped integrate the drive and lifting hardware. We tested the assembled robot on the course.',
      cover:'gantry',alt:'Rail-mounted wood and aluminum robot with a motor, wiring, and load sensor',
      gallery:[
        ['gantry-overview','The carriage on its rail with the suspension line below.'],
        ['gantry','The assembled rail-mounted robot before testing.'],
        ['gantry-breadboard','Breadboard circuit and load cell during bench testing.']
      ],
      video:['gantry-demo.mp4','Obstacle-course demonstration (2.5× speed).','gantry-poster.jpg'],
      story:[
        ['Keeping the load stable','The design brief specified a 1 kg load per robot and a 50 cm cubic envelope. We kept the motor and electronics close to the rail and left a clear path for the suspended load.'],
        ['Testing','I wired and tested the load cell before running the carriage with its payload. Our robot completed the obstacle course.']
      ]
    },
    {
      id:'lure',title:'Fishing lure trajectory',category:'Numerical analysis',date:'Fall 2026',
      context:'ES 55 · Numerical Methods',team:'Independent project',
      summary:'I modeled a cast in MATLAB and found that releasing at 42.57° gained just 16 cm over 45°.',
      opening:'I used MATLAB to find the best release angle for a 20 g fishing lure with air resistance.',
      role:'I wrote the MATLAB model, optimized the release angle, and tested how changing lure mass affects range. I checked the solver against the analytical result for a cast without drag.',
      cover:'trajectory',alt:'Plot of a 20 g lure flying just over 53 meters before reaching the water',
      gallery:[
        ['lure-angle','The modeled range peaks near 42.57° for a 20 g lure.'],
        ['lure-mass','With speed and frontal area fixed, increasing lure mass reduces the effect of drag.']
      ],
      story:[
        ['Solving the flight','I tracked horizontal and vertical position and velocity with MATLAB’s ode45. Gravity and quadratic drag changed the velocity at each step. An event function stopped the solver when the lure reached the water.'],
        ['Checking the result','At 45° with drag turned off, my numerical result matched the analytical range of 65.1768 m. With drag on, the same cast went 52.85 m. I used fminbnd to find the maximum of 53.01 m at 42.57°.'],
        ['Model assumptions','I assumed a drag coefficient of 0.8 and frontal area of 2 cm², with fixed release speed and height. The model does not include wind, lure rotation, or fishing-line drag.']
      ],
      document:['docs/casting-optimization.pdf','MATLAB project report']
    },
    {
      id:'cookie',title:'Cookie press teardown',category:'Reverse engineering',date:'Spring 2026',
      context:'ME 40 · Engineering Design',team:'Three-person team',
      summary:'I modeled four parts in SolidWorks and traced the trigger-to-plunger mechanism.',
      opening:'We took apart a commercial cookie press and reconstructed the mechanism in SolidWorks to see how each squeeze advances the plunger.',
      role:'I modeled four of the 14 components in our team’s assembly. I also helped with the teardown and analysis of the trigger mechanism.',
      cover:'press',alt:'Metal cookie press on the workbench',gallery:[
        ['press','The complete cookie press before disassembly.'],
        ['cookie-teardown','We labeled the parts to keep track of their positions.'],
        ['cookie-exploded','Our team’s exploded assembly view.'],
        ['cookie-mechanism','The press partially disassembled to examine its mechanism.']
      ],
      story:[['From hardware to assembly','We traced the load from the trigger to the plunger and identified how the spring resets the mechanism. We combined our individual part models into one assembly. My parts are items 6, 7, 8, and 13 in the drawing.']],
      document:['docs/cookie-press.pdf','Team assembly drawing']
    },
    {
      id:'desktop',title:'Adaptable classroom desk',category:'Product design',date:'2026',
      context:'Tufts University',team:'Team project',
      summary:'I designed and fabricated removable storage for a teacher’s rolling desk.',
      opening:'A teacher needed a rolling work surface that could carry classroom materials and let students know when she was available.',
      role:'I designed the removable binder and paper holder in CAD, then laser-cut and assembled it. I worked with the team to fit it to the desktop.',
      cover:'desktop-complete',alt:'Rolling wooden desktop with a file organizer attached to the side',
      gallery:[
        ['desktop-complete','The complete prototype with storage along one side.'],
        ['desktop-storage','My removable laser-cut module for binders and loose papers.'],
        ['desktop-availability','The team’s rotating availability sign.'],
        ['desktop-handle','A view of the desk handle design.']
      ],
      story:[['Keeping the surface clear','Moving binders and loose papers to the edge freed up the work surface. Across three prototype rounds, the team also replaced an unstable handle with a rigid support and added a rotating sign for students.']]
    },
    {
      id:'comsol',title:'Brick kiln emissions',category:'Fluid modeling',date:'2026',
      context:'Thermal Fluids · Tufts University',team:'Three-person team',
      summary:'My analytical mass balance predicted 107 µg/m³; our COMSOL winter-wind simulation gave 105 µg/m³ downwind.',
      opening:'We compared an analytical mass balance with COMSOL simulations of particulate emissions from brick kilns.',
      role:'I developed the analytical steady-state mass-balance solution and contributed to analyzing the COMSOL simulations of pollutant transport.',
      facts:[['98 vs 104','Nine kilns · COMSOL vs analytical (µg/m³)'],['105 vs 107','Five kilns · COMSOL vs analytical (µg/m³)'],['44%','Lower total emissions at equal per-kiln rates']],
      cover:'fluid-plume',alt:'Colored concentration contours showing the plumes moving downwind from smokestacks',
      gallery:[
        ['fluid-model','The stack locations and the surrounding model domain.'],
        ['fluid-plume','The simulation shows separate plumes downwind of the stacks.'],
        ['fluid-winter-plumes','Five kilns in one row, spaced 80 m apart, with a 1 m/s winter wind.'],
        ['fluid-winter-profile','Modeled concentration along a line extending 2.4 km downwind from a kiln.']
      ],
      story:[
        ['Analytical model vs. simulation','I derived a steady-state mass balance using the emission rate and airflow, assuming the pollutant was uniformly mixed. For nine kilns in three staggered rows at 3.07 m/s, our COMSOL model leveled off at 98 µg/m³ downwind, close to the analytical estimate of 104 µg/m³.'],
        ['A revised layout under winter conditions','We rearranged the kilns into a single row and reduced their number from nine to five, lowering total emissions by 44% at equal per-kiln rates. With a modeled winter wind of 1 m/s, the downstream concentration still reached about 105 µg/m³, compared with my analytical estimate of 107 µg/m³. Slower airflow offset the improvement from the new layout.'],
        ['Local concentrations','The revised COMSOL model showed a local peak of about 2,860 µg/m³ at each stack, versus the downstream plateau of 105 µg/m³. Both exceed our design target of 35 µg/m³. These were simulated concentrations, not field measurements: the model assumed clean incoming air, prescribed wind and no particle removal.']
      ]
    }
  ],
  experience:[
    ['Mars Snacking','Incoming Manufacturing Intern','Summer 2027','Hackettstown, NJ',''],
    ['Dow','Reliability Engineering Intern','May – Aug 2026','Midland, MI','I built an interactive troubleshooting guide and an AI-assisted investigation database with feedback from operators and engineers.','dow'],
    ['Northeast Microelectronics Internship Program','Semiconductor Extern','July 2026','Hosted by MIT','I was one of 30 students selected from 700 applicants. I explored fabrication and lithography at MIT.nano, IBM Research, GlobalFoundries, NY CREATES, and RPI.','nmip'],
    ['Lavner Education','STEM Instructor','Summer 2025','Villanova, PA','I taught robotics, coding, 3D modeling, and graphic design to more than 300 students ages 6–14.']
  ],
  nanoPhotos:[['nmip','Microelectronics externship participants at the Albany NanoTech Complex.'],['nano-cleanroom','Wearing cleanroom protective clothing during the NMIP externship.']],
  about:[
    {label:'Robotics',title:'The Cavalry · Team 169A',photo:'championship',alt:'VEX robotics teammates holding the Eastern Pennsylvania championship banner in 2024',
      body:'I was team captain, lead builder, and driver for Haverford’s VEX robotics team. We won the 2024 Eastern Pennsylvania High School State Championship and qualified for Worlds three years in a row. I also taught workshops for younger teammates.',
      technical:'During the 2022–23 Spin Up season, I worked on the flywheel with a teammate. After tightening a loose motor casing, our team increased its speed from 2,400 to 2,700 rpm.',
      link:['https://www.youtube.com/watch?v=aeA1c_QHg5o','Watch our 2023 Worlds reveal'],
      photos:[['robot','Over Under (2023–24) · Pennsylvania East State Championship.'],['vex-blackrock','Over Under (2023–24) · Black Rock Open tournament champions.'],['worlds','Spin Up (2022–23) · Worlds robot reveal.'],['robotics-action','2023 Sugar Rush Signature Event.'],['vex-team','Tipping Point (2021–22) · VEX tournament champions.'],['vex-evolution','Change Up (2020–21) · Competition robot.']]},
    {label:'Scouting',title:'Protecting fish at the hatchery',photo:'scout',alt:'Volunteers fitting together the PVC frame of a hatchery cover',
      body:'For my Eagle Scout project, I led more than 20 volunteers in building protective covers for Stony Creek Anglers. We fitted PVC frames with lattice panels to keep predators out of the fish pens.',
      photos:[['hatchery','The completed covers along the hatchery pens.'],['hatchery-building','Working together to construct the protective frames.'],['hatchery-table','Moving a new picnic table at the project site.']]},
    {label:'Fishing & service',title:'From my first cast to teaching kids',photo:'fishing',alt:'Max on a boat holding two fish after a day offshore',
      body:'I’ve caught more than 350 fish species and shared over 65 videos on MZFishing, with more than 150,000 views. From 2021 to 2024, I ran a nonprofit that introduced children to fishing through free group outings. The nonprofit reached more than 50 families overall.',
      link:['https://www.youtube.com/@mzfishing','Visit MZFishing'],
      photos:[['fishing-knifefish','Clown knifefish.'],['fishing-stream','Oaxaca cichlid · stream in Puerto Rico.'],['fishing-butterfly','Raccoon butterflyfish · species #291.']]},
    {label:'Beekeeping',title:'Backyard beekeeping',photo:'beekeeper',alt:'Max inspecting a frame of honeybees in a protective veil',
      body:'I keep honeybees at home. I inspect the frames, harvest the honey, and bottle it to share with friends and teachers.',
      photos:[['honey','Jars of honey from home.'],['bee-inspection','Inspecting a frame at the hives.'],['bee-yard','In the apiary with my backyard hives.']]}
  ]
}
