/* rates-config.js. Build 2026-12-15. One list of services and price ranges for the vendor rate form.
   Read by cw-vendor-hub/rates.html (the vendor page) and by the Admin Hub (vendor-profile.html and
   vendor-rates.html), so the names line up everywhere. Change a range here and every page follows.

   WHERE THE RANGES COME FROM (say this honestly if anyone asks):
   "pay" is what City Wide aims to pay a vendor per square foot, Las Vegas, [big floor, small floor].
   It is worked out from the customer market rates in our own bid calculators
   (strip-and-wax-calculator and Carpet-Cleaning, set by TJ Oct 2026) at the 35% City Wide margin
   those tools use: vendor pay = customer rate x 0.65. Where TJ set a crew floor in the calculator
   (strip and wax, $0.55/SF, Oct 27 2026) the low end never goes under it.
   It is NOT a published survey. No respected publication prints commercial per square foot floor
   care rates for Las Vegas or Reno. The only published market data on the page is wage data from
   the U.S. Bureau of Labor Statistics (MARKET below).
   Northern Nevada = Las Vegas x 1.08, the same regional premium the calculators use.
   A service with pay:null shows no range. The vendor still gives a price. */
(function(){
  "use strict";
  var NNV_MULT = 1.08;

  var GROUPS = [
    { id:"carpet", label:"Carpet cleaning", items:[
      { id:"hwe_tm",   name:"Hot water extraction, truck mount", say:"Steam cleaning with a truck mounted machine.", pay:[0.21,0.12] },
      { id:"hwe_port", name:"Hot water extraction, portable", say:"Steam cleaning with a portable machine you carry inside.", pay:[0.23,0.14] },
      { id:"encap",    name:"Encapsulation", say:"Low moisture cleaning with a CRB or cylinder machine. Dry in about an hour.", pay:[0.12,0.07] },
      { id:"bonnet",   name:"Bonnet cleaning", say:"Rotary machine with a cleaning pad. Light, fast, between deep cleans.", pay:[0.08,0.04] },
      { id:"drycomp",  name:"Dry compound cleaning", say:"Dry powder brushed in and vacuumed out (HOST or similar).", pay:[0.14,0.08] },
      { id:"protect",  name:"Carpet protector", say:"Stain guard sprayed on after cleaning.", pay:[0.10,0.05] },
      { id:"spot",     name:"Spot and stain removal", say:"Price per spot.", unit:"spot", pay:null },
      { id:"uph",      name:"Upholstery, office chair", say:"Price per chair.", unit:"chair", pay:[9.75,9.75] }
    ]},
    { id:"hard", label:"Hard floors (VCT, vinyl, rubber, concrete, wood)", items:[
      { id:"stripwax",    name:"Strip and refinish (strip and wax)", say:"Take off all old finish. Put down new sealer and finish coats.", pay:[0.55,0.65] },
      { id:"scrubrecoat", name:"Top scrub and recoat", say:"Scrub the top coats. Put down new finish coats. No full strip.", pay:[0.27,0.42] },
      { id:"deepscrub",   name:"Deep scrub, no new finish", say:"Machine scrub and rinse only.", pay:[0.14,0.23] },
      { id:"burnish",     name:"Burnish (high speed)", say:"High speed buff to bring back the shine.", pay:[0.04,0.08] },
      { id:"spraybuff",   name:"Spray buff", say:"Spray and buff with a slow speed machine.", pay:[0.07,0.13] },
      { id:"lvt",         name:"LVT or vinyl plank clean and coat", say:"Clean and put down a matte or low gloss finish.", pay:[0.29,0.46] },
      { id:"esd",         name:"Anti-static (ESD) finish", say:"Special finish for computer and lab rooms.", pay:[0.64,0.98] },
      { id:"concrete",    name:"Sealed concrete clean and reseal", say:"Clean and put a new seal or guard coat on sealed concrete or epoxy.", pay:[0.21,0.39] },
      { id:"concpolish",  name:"Concrete grind and polish", say:"Grind and polish bare concrete.", pay:null },
      { id:"wood",        name:"Wood floor screen and recoat", say:"Light sand (screen) and new coat of finish.", pay:[0.72,1.30] }
    ]},
    { id:"stone", label:"Tile, grout and stone", items:[
      { id:"tilegrout",  name:"Tile and grout deep clean", say:"Scrub tile and grout lines and extract the dirty water.", pay:[0.55,0.72] },
      { id:"groutcolor", name:"Grout restoration (color seal)", say:"Clean, then color seal the grout so it looks new.", pay:null },
      { id:"seal",       name:"Tile, grout or stone sealing", say:"Penetrating sealer after cleaning.", pay:[0.39,0.72] },
      { id:"hone",       name:"Marble or terrazzo hone and polish", say:"Grind with diamonds to remove scratches, then polish.", pay:[1.79,3.25] },
      { id:"stonepolish",name:"Marble or terrazzo polish only", say:"Polish to bring back shine. No honing.", pay:null }
    ]}
  ];

  /* Published wage data shown on the page, by region. Source: BLS Occupational Employment and Wage
     Statistics, May 2025, released June 18 2026. Mean hourly wage, building and grounds cleaning and
     maintenance occupations. Checked Dec 15 2026. */
  var MARKET = {
    lv:  { label:"Las Vegas", wage:"20.82", area:"Las Vegas-Henderson-North Las Vegas",
           url:"https://www.bls.gov/regions/west/news-release/2026/occupationalemploymentandwages_lasvegas_20260618.htm" },
    nnv: { label:"Northern Nevada", wage:"20.05", area:"Reno",
           url:"https://www.bls.gov/regions/west/news-release/2026/occupationalemploymentandwages_reno_20260618.htm" }
  };

  var HANDY_SKILLS = ["Drywall patch and repair","Touch-up painting","Full room painting","Doors, locks and closers",
    "Hang signs, boards, TVs and art","Light bulbs and fixtures","Caulking","Baseboard and trim","Ceiling tile",
    "Blinds","Furniture assembly","Shelving","Bathroom accessories (grab bars, holders, dispensers)",
    "Floor tile replacement (VCT, LVT)","Carpet repair","Minor plumbing (faucets, toilets)","Pressure washing",
    "Furniture moving","Exterior touch-ups","Small demolition"];
  var HANDY_AREAS = ["Reno","Sparks","Carson City","Fernley","Minden and Gardnerville","Lake Tahoe","Truckee"];

  function round2(n){ return Math.round(n * 100) / 100; }
  /* Range for one service in one region, low to high, or null. */
  function range(item, region){
    if(!item.pay) return null;
    var m = region === "nnv" ? NNV_MULT : 1, a = round2(item.pay[0] * m), b = round2(item.pay[1] * m);
    return a <= b ? [a, b] : [b, a];
  }
  function find(id){
    for(var g = 0; g < GROUPS.length; g++) for(var i = 0; i < GROUPS[g].items.length; i++) if(GROUPS[g].items[i].id === id) return GROUPS[g].items[i];
    return null;
  }

  window.CW_RATES = { GROUPS:GROUPS, MARKET:MARKET, HANDY_SKILLS:HANDY_SKILLS, HANDY_AREAS:HANDY_AREAS, range:range, find:find, NNV_MULT:NNV_MULT, build:"2026-12-15" };
})();
