const plans = {
  endowment: {
    title: "Endowment Plans",
    items: [
      ["LIC's Single Premium Endowment Plan","717","512N283V03","Current LIC endowment product."],
      ["LIC's New Endowment Plan","714","512N277V03","Current LIC endowment product."],
      ["LIC's New Jeevan Anand","715","512N279V03","Current LIC endowment product."],
      ["LIC's Jeevan Lakshya","733","512N297V03","Current LIC endowment product."],
      ["LIC's Jeevan Labh Plan","736","512N304V03","Current LIC endowment product."],
      ["LIC's Amritbaal","774","512N365V02","Child-oriented savings product; LIC lists guaranteed additions and maturity-age choices."],
      ["LIC's Bima Jyoti","760","512N339V03","Savings life insurance product with guaranteed additions and survival benefit."],
      ["LIC's Nav Jeevan Shree","912","512N387V02","Savings/protection product with guaranteed benefits and limited premium options."],
      ["LIC's Bima Lakshmi","881","512N389V01","Current LIC savings/endowment product designed for female lives."],
      ["LIC's New Jeevan Sathi – Single Premium","888","512N393V01","Current single-premium product."],
      ["LIC's New Jeevan Sathi – Limited Premium","889","512N394V01","Current limited-premium product."]
    ]
  },
  whole: {
    title: "Whole Life Plans",
    items: [
      ["LIC's Jeevan Umang","745","512N312V03","Whole-life plan in LIC's current catalogue."],
      ["LIC's Jeevan Utsav","771","512N363V02","Whole-life savings product with guaranteed additions and income-benefit options subject to policy terms."],
      ["LIC's Jeevan Utsav Single Premium","883","512N392V01","Current single-premium whole-life product."]
    ]
  },
  money: {
    title: "Money Back Plans",
    items: [
      ["LIC's Bima Shree","748","512N316V03","Current money-back category product."],
      ["LIC's New Money Back Plan – 20 Years","720","512N280V03","Current money-back product."],
      ["LIC's New Money Back Plan – 25 Years","721","512N278V03","Current money-back product."],
      ["LIC's New Children's Money Back Plan","732","512N296V03","Child-oriented money-back product."],
      ["LIC's Jeevan Tarun","734","512N299V03","Child-oriented savings/money-back category product."]
    ]
  },
  term: {
    title: "Term Assurance Plans",
    items: [
      ["LIC's Digi Term","876","512N356V02","Pure protection term product; level/increasing sum assured options are available under the current product."],
      ["LIC's Digi Credit Life","878","512N358V01","Term assurance designed for loan liabilities."],
      ["LIC's Yuva Credit Life","877","512N357V01","Current term assurance product."],
      ["LIC's Yuva Term","875","512N355V02","Current term assurance product."],
      ["LIC's New Tech-Term","954","512N351V02","Term product with level/increasing sum assured choices and multiple premium-payment options."],
      ["LIC's New Jeevan Amar","955","512N350V02","Current term assurance product."],
      ["LIC's Saral Jeevan Bima","859","512N341V01","Pure protection term product."],
      ["LIC's Bima Kavach","887","512N360V01","Current pure-risk term plan with two death-benefit options."]
    ]
  },
  pension: {
    title: "Pension & Annuity Plans",
    items: [
      ["LIC's New Pension Plus","867","512L347V01","Current pension/unit-linked retirement product."],
      ["LIC's Jeevan Akshay-VII","857","512N337V06","Immediate annuity product."],
      ["LIC's New Jeevan Shanti","758","512N338V07","Deferred annuity product."],
      ["LIC's Saral Pension","862","512N342V05","Current pension/annuity product."],
      ["LIC's Smart Pension","879","512N386V01","Current pension product."]
    ]
  },
  ulip: {
    title: "Unit Linked Plans",
    items: [
      ["LIC's Index Plus","873","512L354V01","Market-linked insurance product; values are subject to market risk."],
      ["LIC's Nivesh Plus","749","512L317V02","Single-premium ULIP with fund-switching options."],
      ["LIC's SIIP","752","512L334V02","Regular-premium ULIP."],
      ["LIC's Protection Plus","886","512L361V01","Current ULIP product offering life insurance plus market-linked savings."]
    ]
  },
  micro: {
    title: "Micro Insurance Plans",
    items: [
      ["LIC's Micro Bachat","751","512N329V03","Affordable micro-insurance product."],
      ["LIC's Jan Suraksha","880","512N388V01","Current micro-insurance product with guaranteed additions and auto-cover features."]
    ]
  },
  riders: {
    title: "Riders",
    items: [
      ["LIC's Accident Benefit Rider","—","512B203V03","Optional additional cover subject to eligibility and base-policy conditions."],
      ["LIC's Premium Waiver Benefit Rider","—","512B204V04","Optional premium-waiver cover."],
      ["LIC's Accidental Death & Disability Benefit Rider","—","512B209V02","Optional accident/death/disability cover."],
      ["LIC's New Term Assurance Rider","—","512B210V02","Optional term assurance rider."],
      ["LIC's Linked Accidental Death Benefit Rider","—","512A211V02","Optional linked accident-death rider."],
      ["LIC's Critical Illness Health Rider","—","512B227V01","Optional critical-illness health rider."],
      ["LIC's Female Critical Illness Benefit Rider","—","512B226V01","Optional female critical-illness rider."]
    ]
  }
};

const panel = document.getElementById("planPanel");
const list = document.getElementById("planList");
const title = document.getElementById("panelTitle");
document.querySelectorAll("[data-category]").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const data = plans[btn.dataset.category];
    title.textContent = data.title;
    list.innerHTML = data.items.map(p=>`
      <div class="plan-item">
        <h4>${p[0]}</h4>
        <div class="plan-meta">Plan No. ${p[1]} • UIN ${p[2]}</div>
        <p>${p[3]}</p>
      </div>`).join("");
    panel.hidden=false;
    panel.scrollIntoView({behavior:"smooth",block:"start"});
  });
});
document.getElementById("closePanel").addEventListener("click",()=>panel.hidden=true);

document.getElementById("menuToggle").addEventListener("click",()=>{
  document.getElementById("nav").classList.toggle("open");
});
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));

document.getElementById("consultForm").addEventListener("submit",(e)=>{
  e.preventDefault();
  const fd = new FormData(e.currentTarget);
  const name = fd.get("name");
  const mobile = fd.get("mobile");
  const interest = fd.get("interest");
  const message = fd.get("message") || "";
  const text = `Hello Jalindar, I am ${name}. My mobile number is ${mobile}. I am interested in ${interest}. ${message}`;
  window.open("https://wa.me/917219311118?text="+encodeURIComponent(text),"_blank");
});
