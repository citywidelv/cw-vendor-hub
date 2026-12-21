/* City Wide Vendor Shop: Payment Plan Agreement text.
 * One source for the wording. The checkout (shop/index.html) renders it with the order's
 * numbers, and the PandaDoc "Exhibit A - Vendor Shop Payment Plan Terms" template carries the
 * same clauses with the numbers left to each order's schedule. Change the words here, then
 * bump CFG.FINANCE.version in config.js and update the PandaDoc template to match.
 * Reviewed by Harrison, Dec 21 2026. No em dashes. Plain words a small business owner can follow.
 */
(function(){
  const ENTITY = {
    "Las Vegas": "Low Drag, LLC, doing business as City Wide Facility Solutions (Las Vegas)",
    "Northern Nevada": "Dash Two, LLC, doing business as City Wide Facility Solutions (Northern Nevada)"
  };
  const ENTITY_UNPICKED = "the City Wide office you pick on this order: Low Drag, LLC (Las Vegas) or Dash Two, LLC (Northern Nevada), each doing business as City Wide Facility Solutions";
  const COUNTY = { "Las Vegas": "Clark County", "Northern Nevada": "Washoe County" };

  function entity(region){ return ENTITY[region] || ENTITY_UNPICKED; }

  // o: {region, cash, rate, apr, charge, total, months, due} as display strings.
  // Leave o empty (generic:true) for the standing Exhibit A, which points to each order's schedule.
  function summary(o){
    if(o.generic) return "You buy items from City Wide and pay for them over a few months. Each payment comes off the money City Wide pays your company. A credit charge of " + o.rate + "% a month applies only to what you still owe, and you can pay it all off early with no fee.";
    return "You are buying " + o.cash + " in items from City Wide and paying over " + o.months + " months. Each payment comes off the money City Wide pays your company. The credit charge is " + o.rate + "% a month on what you still owe, " + o.charge + " in all if you pay on schedule. You can pay it off early with no fee.";
  }

  // "The short version": five friendly lines shown above the full terms.
  function highlights(o){
    return [
      o.generic ? "Get what your business needs now and pay over 3 or 6 months." : "Get your items now and pay over " + o.months + " months.",
      "Each payment comes off your monthly City Wide payment. Nothing extra to do.",
      "The credit charge is " + o.rate + "% a month, only on what you still owe" + (o.generic ? "." : ", " + o.charge + " in all if you pay on schedule."),
      "Pay it off early any time. No fee.",
      "Buying here is always your choice."
    ];
  }

  function clauses(o){
    const g = !!o.generic;
    const due = o.due || 30;
    return [
      ["Who this is between",
        "This agreement is between your company (\"you\") and " + (g ? (ENTITY[o.region] || "Low Drag, LLC (Las Vegas) or Dash Two, LLC (Northern Nevada), each doing business as City Wide Facility Solutions, whichever one your company works with") : "<span data-fin-entity>" + entity(o.region) + "</span>") + " (\"City Wide\"). City Wide is selling you the items on " + (g ? "each order you place on a payment plan" : "this order") + ". You are buying them for your business, not for personal or household use."],
      ["Buying here is your choice",
        "You never have to buy from City Wide. You can buy the same items anywhere, and buying or not buying here has no effect on the work City Wide offers you."],
      ["Price and credit charge",
        g ? "Each order's payment schedule shows the cash price, the number of monthly payments, each payment amount and the total credit charge. Paying over time adds a credit charge of " + o.rate + "% a month on the balance you still owe, which is " + o.apr + "% a year."
          : "The cash price of the items is " + o.cash + ". Paying over time adds a credit charge of " + o.rate + "% a month on the balance you still owe, which is " + o.apr + "% a year. If you make every payment on schedule, the credit charge is " + o.charge + " and you pay " + o.total + " in all."],
      ["How you pay",
        "You make " + (g ? "the monthly payments shown on the order's schedule" : o.months + " monthly payments in the amounts shown in the schedule") + ". You agree that City Wide takes each payment out of the money City Wide owes your company for its work (a setoff), starting with your first monthly City Wide payment after you place the order. Each payment shows as its own line on your statement. Payments start right away, even if an item is still on its way."],
      ["If there is not enough to cover a payment",
        "If City Wide owes you less than a payment in a month, or you stop working with City Wide, you pay the rest by card, check or another way City Wide accepts within " + due + " days of City Wide's notice."],
      ["Paying early",
        "You can pay off part or all of the balance at any time. There is no fee, and the credit charge stops on what you pay off."],
      ["If a payment is late",
        "If a payment is more than " + due + " days late, the whole balance is due right away. City Wide may take it out of any money City Wide owes you, including money City Wide holds for you under your vendor agreement when that agreement allows. The credit charge keeps running until the balance is paid. You also pay City Wide's reasonable costs to collect, including attorney fees."],
      ["If the final price changes",
        "Prices in the shop are estimates. If the confirmed total is lower, your payments go down to match. If it is higher, City Wide emails you the new schedule and places the order only after you say yes."],
      ["Your items",
        "The items become yours, and your responsibility, when they are delivered. City Wide keeps a security interest in them, which means a right to take them back, until they are paid for. They come with the maker's warranty only, and a problem with an item does not pause your payments. <b>Please note: City Wide gives no other warranty, express or implied, including any warranty of merchantability or fitness for a particular purpose.</b>"],
      ["If City Wide cannot deliver",
        "If City Wide cannot deliver an item, City Wide refunds everything you paid toward that item, including its credit charge, and takes it off your remaining payments."],
      ["You stay independent",
        "You are an independent business, and this is a sale between two businesses. Nothing in it makes you or anyone who works for you an employee of City Wide, or gives City Wide any say in how you do your work. You confirm you can sign for your company."],
      ["Signing and your copy",
        g ? "You may sign this agreement electronically, and an electronic signature counts the same as signing on paper. At checkout, checking the box and typing your name signs that order's schedule under these terms. City Wide emails a copy of each signed schedule to the email on the order. If you did not place an order, tell City Wide within 10 days of that email."
          : "Checking the box and typing your name is your signature, the same as signing on paper. City Wide emails a copy of this agreement and the schedule to the email on this order. If you did not place this order, tell City Wide within 10 days of that email."],
      ["The rest",
        "Nevada law applies. Any dispute is heard in the courts of " + (g ? countyText(o.region) : (COUNTY[o.region] ? "<span data-fin-county>" + COUNTY[o.region] + "</span>" : "<span data-fin-county>Clark County for Las Vegas orders or Washoe County for Northern Nevada orders</span>")) + ". This agreement adds to your vendor agreement. If the two conflict about these payments, this agreement controls."]
    ];
  }

  function countyText(region){ return COUNTY[region] || "Clark County for Las Vegas orders or Washoe County for Northern Nevada orders"; }

  // Plain text of the whole agreement, for the order record and the vendor's emailed copy.
  function plain(o){
    const strip = s => String(s).replace(/<[^>]+>/g, "");
    const lines = ["PAYMENT PLAN AGREEMENT" + (o.version ? " (version " + o.version + ")" : ""), "", "The short version:"].concat(highlights(o).map(h => "- " + h), [""]);
    clauses(o).forEach((c, i) => lines.push((i + 1) + ". " + c[0] + ". " + strip(c[1])));
    return lines.join("\n");
  }

  const api = { entity, countyText, summary, highlights, clauses, plain, ENTITY, COUNTY };
  if (typeof window !== "undefined") window.CW_PAYPLAN = api;
  if (typeof module !== "undefined") module.exports = api;
})();
