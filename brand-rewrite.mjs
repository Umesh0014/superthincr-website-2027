import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const brandMarkup = `
<style data-superthincr-brand>
.navbar_logo,
.footer_logo {
  display: none !important;
}
.nabar_logo-white::after,
.nabar_logo-black::after,
.footer_top-brand-logo::after {
  content: "superthincr";
  display: block;
  font-family: inherit;
  font-size: 2.8rem;
  font-weight: 600;
  letter-spacing: -0.06em;
  line-height: 1;
  white-space: nowrap;
}
.nabar_logo-white::after,
.footer_top-brand-logo::after {
  color: #fff;
}
.nabar_logo-black::after {
  color: #0a0a0a;
}
.navbar_logo-wrapper {
  min-width: 15rem;
}
.footer_email-wrapper {
  align-items: center !important;
  gap: 10px !important;
  max-width: none !important;
  width: max-content !important;
}
.footer_email {
  flex: 0 0 auto !important;
  max-width: none !important;
  width: auto !important;
}
.copy-email_wrapper {
  flex: 0 0 1rem !important;
  margin-left: 0 !important;
  transform: none !important;
}
.superthincr-relevel-logo {
  align-items: flex-start;
  color: #fff;
  display: inline-flex;
  flex-direction: column;
  font-size: 1.7rem;
  font-weight: 700;
  justify-content: center;
  letter-spacing: -0.04em;
  line-height: 0.8;
  max-height: none !important;
  white-space: nowrap;
}
.superthincr-relevel-logo small {
  font-size: 0.56rem;
  font-weight: 500;
  letter-spacing: 0;
  line-height: 1;
  margin-top: 0.32rem;
}
.superthincr-discovery-logo {
  align-items: center;
  display: inline-flex;
  gap: 0.08rem;
  max-height: none !important;
}
.superthincr-discovery-logo img {
  display: block;
  height: 28px;
  max-width: 150px;
  object-fit: contain;
  width: auto;
}
.superthincr-discovery-logo b {
  color: #fff;
  font-size: 1rem;
  font-weight: 500;
  line-height: 1;
}
@media (min-width: 992px) {
  .navbar_dropmenu.superthincr-industries-grid.is-desktop .navbar_dropmenu-section-wrapper {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    column-gap: clamp(3rem, 7vw, 8rem) !important;
    row-gap: 2rem !important;
    width: 100% !important;
  }
  .navbar_dropmenu.superthincr-industries-grid.is-desktop .navbar_dropmenu-section-wrapper > .navbar_dropmenu-section {
    display: contents !important;
  }
  .navbar_dropmenu.superthincr-industries-grid.is-desktop .navbar_dropmenu-link {
    width: 100% !important;
  }
}
@media (max-width: 767px) {
  .nabar_logo-white::after,
  .nabar_logo-black::after,
  .footer_top-brand-logo::after {
    font-size: 2.2rem;
  }
  .navbar_logo-wrapper {
    min-width: 11.5rem;
  }
  .industry-hero_bottom .trusted_logos {
    column-gap: 1.25rem !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    row-gap: 2rem !important;
  }
  .industry-hero_bottom .trusted_logo {
    justify-self: center;
    max-width: 135px !important;
  }
  .industry-hero_bottom .trusted_logos > :last-child {
    grid-column: 1 / -1;
  }
}
</style>
<script data-superthincr-brand>
document.addEventListener('DOMContentLoaded',function(){
  document.querySelectorAll('.footer_email').forEach(function(link){
    link.href='mailto:hello@superthincr.com';
    var label=link.querySelector('div');
    if(label)label.textContent='hello@superthincr.com';
  });
  document.querySelectorAll('[fs-copyclip-text]').forEach(function(button){
    button.setAttribute('fs-copyclip-text','hello@superthincr.com');
  });
});
</script>`;

const sintaCasePolishStyles = `
<style data-superthincr-sinta-polish>
.superthincr-sinta-case .cs_section-hero {
  background: #07030d;
  color: #fff;
  isolation: isolate;
  overflow: hidden;
  position: relative;
}
.superthincr-sinta-case .cs_section-hero::before,
.superthincr-sinta-case .cs_section-hero::after {
  display: none;
}
.superthincr-sinta-case .cs_section-hero-bg {
  display: none;
}
.superthincr-sinta-case .sinta-hero-shader-canvas {
  display: block;
  height: 100%;
  inset: 0;
  pointer-events: none;
  position: absolute;
  width: 100%;
  z-index: 0;
}
.superthincr-sinta-case .cs_hero-content {
  position: relative;
  z-index: 2;
}
.superthincr-sinta-case .cs_section-hero .heading-style-h1,
.superthincr-sinta-case .cs_section-hero .breadcrumbs_link,
.superthincr-sinta-case .cs_section-hero .breadcrumbs_text,
.superthincr-sinta-case .cs_section-hero .cs_case-tag {
  color: #fff !important;
}
.superthincr-sinta-case .nabar_logo-white::after,
.superthincr-sinta-case .navbar_links-desktop .navbar_link-title:not(.is-green),
.superthincr-sinta-case .navbar_dropdown-toggle-icon {
  color: #fff !important;
}
.superthincr-sinta-case .navbar_dropdown-toggle-icon svg path {
  fill: #fff !important;
  stroke: #fff !important;
}
.superthincr-sinta-case .heading-style-h1 {
  letter-spacing: -0.055em;
  line-height: 0.98;
  max-width: 100%;
  text-wrap: balance;
}
.superthincr-sinta-case .breadcrumbs {
  align-items: center;
  backdrop-filter: blur(14px);
  background: rgba(5, 7, 11, 0.34);
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 999px;
  display: inline-flex;
  padding: 0.65rem 1rem;
  width: max-content;
}
.superthincr-sinta-case .cs_case-tag {
  backdrop-filter: blur(14px);
  background: rgba(5, 7, 11, 0.3);
  border-color: rgba(255, 255, 255, 0.28) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16);
}
.superthincr-sinta-case .cs_section-subhero {
  background: linear-gradient(180deg, #f4f5f7 0%, #ffffff 38%);
}
.superthincr-sinta-case .cs_subhero-banner {
  background: #eef0f3;
  border: 0;
  border-radius: 20px;
  box-shadow:
    0 2px 4px rgba(20, 21, 21, 0.06),
    0 28px 72px rgba(20, 21, 21, 0.14);
  clip-path: inset(0 round 20px);
  display: block;
}
.superthincr-sinta-case .cs_subhero-cards {
  gap: clamp(0.75rem, 1.4vw, 1.25rem);
  margin-top: clamp(1.5rem, 3vw, 2.5rem);
}
.superthincr-sinta-case .cs_subhero-card {
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(20, 21, 21, 0.08);
  border-radius: 1.25rem;
  box-shadow: 0 12px 32px rgba(20, 21, 21, 0.06);
}
.superthincr-sinta-case .cs_subhero-about {
  background: transparent;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  margin-top: clamp(2rem, 4vw, 4rem);
  padding: clamp(1.5rem, 3vw, 3rem);
}
.superthincr-sinta-case .cs_subhero-about-left .cs_hero-tags.cs_subhero {
  display: none !important;
}
.superthincr-sinta-case .cs_subhero-about .cs_about-details {
  font-weight: 400 !important;
}
.superthincr-sinta-case .cs_fs-results_item {
  border-color: #BDD189 !important;
  transition:
    background-color 220ms ease,
    border-color 220ms ease,
    color 220ms ease;
}
.superthincr-sinta-case .cs_fs-results_item:hover,
.superthincr-sinta-case .cs_fs-results_item:focus-within {
  background-color: #BDD189 !important;
  border-color: #BDD189 !important;
  color: #141515 !important;
}
.superthincr-sinta-case .cs_fs-results_item:hover .cs_fs-results-richtext,
.superthincr-sinta-case .cs_fs-results_item:hover .cs_fs-results-richtext h3,
.superthincr-sinta-case .cs_fs-results_item:hover .cs_fs-results-richtext p,
.superthincr-sinta-case .cs_fs-results_item:focus-within .cs_fs-results-richtext,
.superthincr-sinta-case .cs_fs-results_item:focus-within .cs_fs-results-richtext h3,
.superthincr-sinta-case .cs_fs-results_item:focus-within .cs_fs-results-richtext p {
  color: #141515 !important;
}
@media (max-width: 767px) {
  .superthincr-sinta-case .heading-style-h1 {
    font-size: clamp(3rem, 12vw, 4.75rem);
    max-width: 100%;
  }
  .superthincr-sinta-case .sinta-title-break {
    display: none;
  }
  .superthincr-sinta-case .breadcrumbs {
    max-width: 100%;
    overflow: hidden;
    padding: 0.55rem 0.8rem;
  }
  .superthincr-sinta-case .cs_subhero-banner {
    border-radius: 1.25rem;
    clip-path: inset(0 round 1.25rem);
  }
  .superthincr-sinta-case .cs_subhero-card {
    border-radius: 1rem;
  }
}
</style>`;

const sintaCaseRuntimeMarkup = `
<style data-superthincr-sinta-runtime>
.superthincr-sinta-case {
  --case-section-gap: 120px;
  --hero-overlap: clamp(8rem, 12vw, 13rem);
}
.superthincr-sinta-case .cs_section-hero {
  min-height: 0;
  padding-bottom: calc(var(--case-section-gap) + var(--hero-overlap));
}
.superthincr-sinta-case .cs_section-subhero .cs_subhero-banner {
  margin-top: calc(-1 * var(--hero-overlap));
}
.superthincr-sinta-case .cs_subhero-content > .cs_subhero-cards,
.superthincr-sinta-case .cs_subhero-content > .cs_subhero-about,
.superthincr-sinta-case .cs_rich-text-1024 > h2 {
  margin-top: var(--case-section-gap);
}
.superthincr-sinta-case .cs_subhero-content > .cs_subhero-about {
  padding-block: 0;
}
.superthincr-sinta-case .cs_section-subhero {
  padding-bottom: var(--case-section-gap);
}
.superthincr-sinta-case .cs_fs-results-block {
  padding-block: var(--case-section-gap);
}
.superthincr-sinta-case .cs_page-main > .cs-section.is-dark {
  padding-block: 0;
}
.superthincr-sinta-case .cs_page-main > .section-separator {
  height: var(--case-section-gap);
}
.superthincr-sinta-case .cs_page-main > .section_services-page-contact.is-cs-page,
.superthincr-sinta-case .footer {
  padding-top: 0;
}
@media (max-width: 767px) {
  .superthincr-sinta-case {
    --hero-overlap: 6rem;
  }
  .superthincr-sinta-case .cs_ba-main > .cs_ba-content {
    margin-top: 0;
  }
}

/* Reuse the original screen artwork for both modals, scoped to onboarding. */
.superthincr-sinta-case .cs_section-rich-content figure > div:has(> img[src*="sinta-career-hub-mist-blue"]) {
  --onboarding-art: url('/assets/sinta-career-hub-mist-blue-4k.png?v=1');
  position: relative;
  background: #e8f0f6;
}
.superthincr-sinta-case .cs_section-rich-content figure > div > img[src*="sinta-career-hub-mist-blue"] {
  opacity: 0;
}
.sinta-onboarding-browser {
  width: 67.1% !important;
  height: 92.2% !important;
  position: absolute;
  inset: 3.2% 2.9% 4.6% 30%;
  border-radius: 2% / 2.6%;
  box-shadow: 0 4px 16px #10244240;
  background: linear-gradient(90deg, #204c76, #59b1c2) bottom / 100% 92% no-repeat,
    var(--onboarding-art) 91.2% 40.9% / 149.03% auto no-repeat;
}
.sinta-onboarding-browser::before,
.sinta-onboarding-browser::after {
  content: "";
  position: absolute;
  background-image: var(--onboarding-art);
  box-shadow: 0 6px 18px #122b4740;
}
.sinta-onboarding-browser::before {
  inset: 10% auto auto -39.6%;
  width: 56.6%;
  height: 82.2%;
  background-size: 335.3% auto;
  background-position: 69.27% 51.4%;
  border-radius: 2.4% / 2.15%;
}
.sinta-onboarding-browser::after {
  inset: 19.1% auto auto 27.8%;
  width: 44.4%;
  height: 64.5%;
  background-size: 263.3% auto;
  background-position: 5.54% 50.4%;
  border-radius: 2.4% / 2.15%;
}

.cs_ba-content > div:first-child .cs_ba-content-block {
  background-color: #FCFEEB !important;
}
.cs_ba-content > div:nth-child(2) .cs_ba-content-block {
  background-color: #EBFCEB !important;
}
.cs_ba-content > div:nth-child(2) .cs_ba-text {
  color: #141515 !important;
}
[data-sinta-onboarding-replica] figure + figure {
  margin-top: 16px !important;
}
[data-sinta-career-hub-replica] figure + figure {
  margin-top: 16px !important;
}
.superthincr-sinta-case .cs_section-rich-content figure {
  border-radius: 20px !important;
  display: block !important;
  overflow: hidden !important;
}
.superthincr-sinta-case .cs_section-rich-content figure > div {
  display: block !important;
  line-height: 0 !important;
}
.superthincr-sinta-case .cs_section-rich-content figure img {
  border-radius: inherit !important;
  display: block;
}
</style>
<script data-superthincr-sinta-runtime>
document.addEventListener('DOMContentLoaded',function(){
  var problemText=document.querySelector('.cs_ba-content > div:first-child .cs_ba-text');
  if(problemText){
    problemText.textContent=problemText.textContent.replace(/\s*—\s*/g,' ');
  }
  var moodboardHeading=Array.from(document.querySelectorAll('.cs_rich-text-1024 > h2')).find(function(heading){
    return heading.textContent.trim()==='Moodboard';
  });
  if(moodboardHeading){
    var moodboardNode=moodboardHeading.nextElementSibling;
    while(moodboardNode&&moodboardNode.tagName!=='H2'){
      var nextMoodboardNode=moodboardNode.nextElementSibling;
      moodboardNode.remove();
      moodboardNode=nextMoodboardNode;
    }
    moodboardHeading.remove();
  }
  var specialistsPanel=document.querySelector('img[src*="sinta-hr-specialists-laptop-historical-dashboard.png"]');
  if(specialistsPanel){
    specialistsPanel.src='/assets/sinta-hr-specialists-device-panels-clean-cutout.png?v=ebfceb-clean-cutout';
    specialistsPanel.alt='Historical hiring dashboards shown on a laptop, tablet, and overlapping mobile phone';
    var specialistsBackground=specialistsPanel.parentElement;
    if(specialistsBackground){
      specialistsBackground.style.backgroundColor='transparent';
      specialistsBackground.style.position='relative';
      specialistsBackground.style.borderRadius='20px';
      specialistsBackground.style.overflow='hidden';
      specialistsPanel.style.position='relative';
      specialistsPanel.style.zIndex='1';
      ['left','right'].forEach(function(side){
        var panelBackground=document.createElement('span');
        panelBackground.setAttribute('aria-hidden','true');
        panelBackground.setAttribute('data-specialists-panel-background',side);
        panelBackground.style.position='absolute';
        panelBackground.style.top='0';
        panelBackground.style.bottom='0';
        panelBackground.style.width='calc(50% - 3px)';
        panelBackground.style[side]='0';
        panelBackground.style.backgroundColor='#EBFCEB';
        panelBackground.style.borderRadius='20px';
        panelBackground.style.pointerEvents='none';
        panelBackground.style.zIndex='0';
        specialistsBackground.insertBefore(panelBackground,specialistsPanel);
      });
    }
  }
  var uiCollage=document.querySelector('img[alt="__wf_reserved_inherit"]');
  if(uiCollage){
    uiCollage.src='/assets/sinta-ui-collage-fcfeeb-4k.png?v=fcfeeb-4k';
    uiCollage.alt='Sinta talent acquisition interface collage';
    var uiCollageBackground=uiCollage.parentElement;
    if(uiCollageBackground){
      uiCollageBackground.style.backgroundColor='#FCFEEB';
    }
  }
  var onboardingSection=document.querySelector('.cs_section-rich-content');
  var resultsSection=document.querySelector('.cs_fs-components');
  if(onboardingSection&&resultsSection&&!document.querySelector('[data-sinta-onboarding-replica]')){
    var onboardingReplica=onboardingSection.cloneNode(true);
    onboardingReplica.setAttribute('data-sinta-onboarding-replica','');
    var onboardingReplicaHeading=onboardingReplica.querySelector('h2');
    var onboardingReplicaParagraph=onboardingReplica.querySelector('p');
    if(onboardingReplicaHeading){
      onboardingReplicaHeading.textContent='A personalised Career Hub homepage';
    }
    if(onboardingReplicaParagraph){
      onboardingReplicaParagraph.textContent='We created a centralised homepage that brings together tailored job recommendations, learning opportunities, mentorship and career updates, helping employees discover opportunities aligned with their professional goals.';
    }
    resultsSection.parentElement.insertBefore(onboardingReplica,resultsSection);
    var careerHubReplica=onboardingReplica.cloneNode(true);
    careerHubReplica.removeAttribute('data-sinta-onboarding-replica');
    careerHubReplica.setAttribute('data-sinta-career-hub-replica','');
    var careerHubReplicaHeading=careerHubReplica.querySelector('h2');
    var careerHubReplicaParagraph=careerHubReplica.querySelector('p');
    if(careerHubReplicaHeading){
      careerHubReplicaHeading.textContent='Connecting talent through an internal project marketplace';
    }
    if(careerHubReplicaParagraph){
      careerHubReplicaParagraph.textContent='We designed a project marketplace that enables employees to discover skill-based opportunities while helping managers create projects, identify suitable talent and build cross-functional teams.';
    }
    var careerHubSharpVisual=careerHubReplica.querySelector('img[alt="Career Hub onboarding screens for reviewing experience and career goals"]');
    if(careerHubSharpVisual){
      careerHubSharpVisual.src='/assets/sinta-career-hub-sharp-4k.png?v=1';
      careerHubSharpVisual.alt='Career Hub personalised homepage with job recommendations, tasks and team activity';
    }
    var careerHubDevicePanels=careerHubReplica.querySelector('img[alt="Historical hiring dashboards shown on a laptop, tablet, and overlapping mobile phone"]');
    if(careerHubDevicePanels){
      var careerHubDevicePanelsFigure=careerHubDevicePanels.closest('figure');
      if(careerHubDevicePanelsFigure){
        careerHubDevicePanelsFigure.remove();
      }
    }
    var careerHubFeedVisual=careerHubReplica.querySelector('img[alt="Sinta talent acquisition interface collage"]');
    if(careerHubFeedVisual){
      careerHubFeedVisual.src='/assets/sinta-career-hub-feed-matched-4k.png?v=1';
      careerHubFeedVisual.alt='Career Hub employee feed, learning recommendations and project activity collage';
    }
    resultsSection.parentElement.insertBefore(careerHubReplica,resultsSection);
    var homepageMistBlueVisual=onboardingReplica.querySelector('img[alt="Career Hub onboarding screens for reviewing experience and career goals"]');
    if(homepageMistBlueVisual){
      homepageMistBlueVisual.src='/assets/sinta-career-hub-screen-update-trimmed-4k.png?v=1';
      homepageMistBlueVisual.alt='Career Hub project creation interface shown on laptop and tablet';
    }
    var homepageDevicePanels=onboardingReplica.querySelector('img[alt="Historical hiring dashboards shown on a laptop, tablet, and overlapping mobile phone"]');
    if(homepageDevicePanels){
      var homepageDevicePanelsFigure=homepageDevicePanels.closest('figure');
      if(homepageDevicePanelsFigure){
        homepageDevicePanelsFigure.remove();
      }
    }
    var homepageCollage=onboardingReplica.querySelector('img[alt="Sinta talent acquisition interface collage"]');
    if(homepageCollage){
      homepageCollage.src='/assets/sinta-career-hub-lavender-4k.png?v=1';
      homepageCollage.alt='Career Hub internal project marketplace interface collage on a lavender background';
    }
    var onboardingImage=onboardingSection.querySelector('img[src*="sinta-career-hub-mist-blue"]');
    if(onboardingImage && !onboardingImage.parentElement.querySelector('.sinta-onboarding-browser')){
      var browserFrame=document.createElement('span');
      browserFrame.className='sinta-onboarding-browser';
      browserFrame.setAttribute('aria-hidden','true');
      onboardingImage.parentElement.appendChild(browserFrame);
    }
    var onboardingCollage=onboardingSection.querySelector('img[alt="Sinta talent acquisition interface collage"]');
    if(onboardingCollage){
      var onboardingCollageFigure=onboardingCollage.closest('figure');
      if(onboardingCollageFigure){
        onboardingCollageFigure.remove();
      }
    }
    var onboardingDevicePanels=onboardingSection.querySelector('img[alt="Historical hiring dashboards shown on a laptop, tablet, and overlapping mobile phone"]');
    if(onboardingDevicePanels){
      var onboardingDevicePanelsFigure=onboardingDevicePanels.closest('figure');
      if(onboardingDevicePanelsFigure){
        onboardingDevicePanelsFigure.remove();
      }
    }
  }
});
</script>
<script src="/assets/sinta-hero-shader.js?v=3" defer data-superthincr-sinta-shader></script>`;

const qtalentLiquidMetalRuntimeMarkup = `
<style data-superthincr-qtalent-liquid-metal-runtime>
.superthincr-qtalent-case .cs_page-main > .section_services-page-contact.is-cs-page {
  padding-top: 0;
}
@media (max-width: 767px) {
  .superthincr-qtalent-case .cs_ba-main > .cs_ba-content {
    margin-top: 0;
  }
}
.superthincr-qtalent-case {
  --case-section-gap: 120px;
  --hero-overlap: clamp(8rem, 12vw, 13rem);
}
.superthincr-qtalent-case .cs_subhero-cards {
  margin-top: var(--case-section-gap);
}
.superthincr-qtalent-case .footer {
  padding-top: 0;
}
.superthincr-qtalent-case .cs_subhero-about,
.superthincr-qtalent-case .cs_rich-text-1024 h2 {
  margin-top: var(--case-section-gap);
}
.superthincr-qtalent-case .cs_section-subhero {
  padding-bottom: var(--case-section-gap);
}
.superthincr-qtalent-case .cs_subhero-about {
  padding-bottom: var(--case-section-gap);
}
.superthincr-qtalent-case .cs_fs-components .cs_fs-app-flow-768,
.superthincr-qtalent-case .cs_fs-components .cs_fs-app-flow-375,
.superthincr-qtalent-case .cs_fs-components .cs_fs-competitors-375 {
  display: none;
}
.superthincr-qtalent-case .cs_fs-results-block {
  padding-block: var(--case-section-gap);
}
.superthincr-qtalent-case .cs_page-main > .cs-section.is-dark {
  padding-block: 0;
}
.superthincr-qtalent-case .cs_page-main > .section-separator {
  height: var(--case-section-gap);
}
.superthincr-qtalent-case .cs_section-subhero .cs_subhero-banner {
  margin-top: calc(-1 * var(--hero-overlap));
}
@media (max-width: 767px) {
  .superthincr-qtalent-case {
    --hero-overlap: 6rem;
  }
}
.superthincr-qtalent-case .cs_section-hero {
  min-height: 0;
  padding-bottom: calc(var(--case-section-gap) + var(--hero-overlap));
  background: linear-gradient(175deg, #211047, #635482 55%, #211047);
  isolation: isolate;
  overflow: hidden;
  position: relative;
}
.superthincr-qtalent-case .cs_section-hero::after,
.superthincr-qtalent-case .cs_section-hero-bg {
  display: none !important;
}
.superthincr-qtalent-case .qtalent-liquid-metal-canvas {
  display: block;
  height: 100%;
  inset: 0;
  pointer-events: none;
  position: absolute;
  width: 100%;
  z-index: 0;
}
.superthincr-qtalent-case .cs_section-hero > .cs-container-l,
.superthincr-qtalent-case .cs_hero-content {
  position: relative;
  z-index: 1;
}
@media (prefers-reduced-motion: reduce) {
  .superthincr-qtalent-case .qtalent-liquid-metal-canvas {
    pointer-events: none;
  }
}
</style>
<script src="/assets/qtalent-liquid-metal-hero.js?v=2" defer data-superthincr-qtalent-liquid-metal-runtime></script>`;

const gradworkCaseGradientStyles = `
<style data-superthincr-gradwork-gradient>
.superthincr-gradwork-case .cs_page-main > .section_services-page-contact.is-cs-page {
  padding-top: 0;
}
@media (max-width: 767px) {
  .superthincr-gradwork-case .cs_ba-main > .cs_ba-content {
    margin-top: 0;
  }
}
.superthincr-gradwork-case {
  --case-section-gap: 120px;
  --hero-overlap: clamp(8rem, 12vw, 13rem);
}
.superthincr-gradwork-case .cs_subhero-cards {
  margin-top: var(--case-section-gap);
}
.superthincr-gradwork-case .footer {
  padding-top: 0;
}
.superthincr-gradwork-case .cs_subhero-about,
.superthincr-gradwork-case .cs_rich-text-1024 h2 {
  margin-top: var(--case-section-gap);
}
.superthincr-gradwork-case .cs_section-subhero {
  padding-bottom: var(--case-section-gap);
}
.superthincr-gradwork-case .cs_subhero-about {
  padding-bottom: 0;
}
.superthincr-gradwork-case .cs_fs-results-block {
  padding-block: var(--case-section-gap);
}
.superthincr-gradwork-case .cs_page-main > .cs-section.is-dark {
  padding-block: 0;
}
.superthincr-gradwork-case .cs_page-main > .section-separator {
  height: var(--case-section-gap);
}
.superthincr-gradwork-case .cs_section-hero {
  background: #050505;
  isolation: isolate;
  min-height: 0;
  padding-bottom: calc(var(--case-section-gap) + var(--hero-overlap));
  overflow: hidden;
  position: relative;
}
.superthincr-gradwork-case .cs_section-hero::after,
.superthincr-gradwork-case .cs_section-hero-bg {
  display: none !important;
}
.superthincr-gradwork-case .gradwork-hero-gradient-canvas {
  display: block;
  height: 100%;
  inset: 0;
  pointer-events: none;
  position: absolute;
  width: 100%;
  z-index: 0;
}
.superthincr-gradwork-case .cs_hero-content {
  position: relative;
  z-index: 1;
}
.superthincr-gradwork-case .cs_section-hero > .cs-container-l {
  position: relative;
  z-index: 1;
}
.superthincr-gradwork-case .cs_section-subhero {
  position: relative;
  z-index: 2;
}
.superthincr-gradwork-case .cs_section-subhero .cs_subhero-banner {
  border-radius: 20px;
  display: block !important;
  margin-top: calc(-1 * var(--hero-overlap)) !important;
  position: relative;
  transform: none !important;
  width: 100%;
  z-index: 2;
}
@media (max-width: 767px) {
  .superthincr-gradwork-case {
    --hero-overlap: 6rem;
  }
}
.superthincr-gradwork-case .cs_ba-main {
  position: relative;
}
.superthincr-gradwork-case .cs_ba-content > div:first-child .cs_ba-content-block {
  background-color: #FFEFEF !important;
}
.superthincr-gradwork-case .cs_ba-content > div:nth-child(2) .cs_ba-content-block {
  background-color: #EEFFF1 !important;
}
.superthincr-gradwork-case .cs_ba-main::before,
.superthincr-gradwork-case .cs_ba-main::after {
  background: radial-gradient(circle at center, #fff 0 5px, transparent 6px), #FFDCDC;
  border-radius: 50%;
  content: "";
  height: 46px;
  pointer-events: none;
  position: absolute;
  top: 3px;
  transform: translateX(-50%);
  width: 46px;
  z-index: 2;
}
.superthincr-gradwork-case .cs_ba-main::before {
  left: 25%;
}
.superthincr-gradwork-case .cs_ba-main::after {
  background: radial-gradient(circle at center, #fff 0 5px, transparent 6px), #DDF7E3;
  left: 75%;
}
.superthincr-gradwork-case .gradwork-split-visuals {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin-top: 16px;
  width: 100%;
}
.superthincr-gradwork-case img[alt="Eightfold AI Recruiter product interface collage on a blue background"] {
  display: block;
}
.superthincr-gradwork-case figure:has(img[alt="Eightfold AI Recruiter product interface collage on a blue background"]) > div {
  display: block;
  line-height: 0;
}
.superthincr-gradwork-case .gradwork-split-visual-panel {
  aspect-ratio: 1560 / 1201;
  background: #BCE5FF;
  border-radius: 20px;
  overflow: hidden;
}
.superthincr-gradwork-case .gradwork-split-visual-panel.is-left,
.superthincr-gradwork-case .gradwork-split-visual-panel.is-right {
  background-color: #BCE5FF !important;
}
.superthincr-gradwork-case .gradwork-split-visual-panel img {
  display: block;
  height: 100% !important;
  margin: 0 !important;
  max-width: none !important;
}
.superthincr-gradwork-case .gradwork-split-visual-panel.is-left img {
  width: 200% !important;
}
.superthincr-gradwork-case .gradwork-split-visual-panel.is-right img {
  border-radius: 12px;
  height: auto !important;
  left: 0;
  object-fit: contain;
  object-position: left top;
  position: absolute;
  top: 12.5%;
  transform: none;
  width: 90% !important;
}
.superthincr-gradwork-case .gradwork-split-visual-panel.is-right {
  padding: 0;
  position: relative;
}
.superthincr-gradwork-case .cs_fs-results_item {
  border-color: #BCE5FF !important;
  transition: background-color 220ms ease, border-color 220ms ease;
}
.superthincr-gradwork-case .cs_fs-results_item:hover,
.superthincr-gradwork-case .cs_fs-results_item:focus-within {
  background-color: #BCE5FF !important;
  border-color: #BCE5FF !important;
}
@media (max-width: 767px) {
  .superthincr-gradwork-case .gradwork-split-visuals {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>`;

const gradworkCaseGradientRuntime = `
<script src="/assets/gradwork-hero-gradient.js?v=8" defer data-superthincr-gradwork-gradient-runtime></script>`;

const additionalTrustedLogos = `
<img data-superthincr-trusted-logo loading="eager" src="/assets/unacademy-white.svg" alt="Unacademy logo" class="trusted_logo" style="height:28px;width:auto;max-width:190px;object-fit:contain">
<img data-superthincr-trusted-logo loading="eager" src="/assets/uber-white.svg" alt="Uber logo" class="trusted_logo" style="height:28px;width:auto;max-width:190px;object-fit:contain">
<img data-superthincr-trusted-logo loading="eager" src="/assets/amazon-white.svg" alt="Amazon logo" class="trusted_logo" style="height:28px;width:auto;max-width:190px;object-fit:contain">
<img data-superthincr-trusted-logo loading="eager" src="/assets/discovery-white.svg" alt="Discovery logo" class="trusted_logo" style="height:28px;width:auto;max-width:190px;object-fit:contain">`;

const hrTechAdditionalTrustedLogos = `
<img data-superthincr-hrtech-trusted-logo loading="eager" src="/assets/eightfold.svg" alt="Eightfold logo" class="trusted_logo" style="height:28px;width:auto;max-width:170px;object-fit:contain">
<span data-superthincr-hrtech-trusted-logo class="trusted_logo superthincr-relevel-logo" aria-label="Relevel by Unacademy"><strong>Relevel</strong><small>by Unacademy</small></span>
<img data-superthincr-hrtech-trusted-logo loading="eager" src="/assets/uber-white.svg" alt="Uber logo" class="trusted_logo" style="height:28px;width:auto;max-width:150px;object-fit:contain">
<img data-superthincr-hrtech-trusted-logo loading="eager" src="/assets/amazon-white.svg" alt="Amazon logo" class="trusted_logo" style="height:28px;width:auto;max-width:150px;object-fit:contain">
<span data-superthincr-hrtech-trusted-logo class="trusted_logo superthincr-discovery-logo" aria-label="Discovery Plus logo"><img loading="eager" src="/assets/discovery-white.svg" alt=""><b aria-hidden="true">+</b></span>`;

const hrTechProducts = [
  {
    name: 'Eightfold Applicant Tracking System (ATS)',
    href: '/works/hrworkcycles',
    features: ['Candidate pipelines', 'Hiring approvals', 'Offer management'],
  },
  {
    name: 'Eightfold TA Dashboards',
    href: '/case/ta-dashboards',
    features: ['Role-based dashboards', 'Hiring bottlenecks', 'Priority tasks', 'One-click data drill-downs'],
  },
  {
    name: 'Eightfold AI Recruiter',
    href: '/case/gradwork',
    features: ['Candidate sourcing', 'Candidate screening', 'Interview scheduling', 'AI recruiting guardrails'],
  },
  {
    name: 'Eightfold Career Planner',
    href: '/case/qtalent',
    features: ['Career paths', 'Role exploration', 'Skill insights', 'Mentorship'],
  },
  {
    name: 'Eightfold Career Hub',
    href: '/case/sinta',
    features: ['Personalized homepage', 'Employee onboarding', 'Opportunity discovery', 'Internal project marketplace'],
  },
];

const hrTechProductsMarkup = `
  <div class="industry-h2-rich is-products w-richtext"><h2>HR tech products we <em>design</em></h2></div>
  <div class="industry-products_grid">${hrTechProducts.map(({ name, href, features }) => `
    <a class="industry-products_card" href="${href}" aria-label="View the ${name} case study">
      <div class="industry-products_card-top">
        <img loading="lazy" src="https://cdn.prod.website-files.com/65647bbe0d57c8abad78e939/6a2666c1a70270fa09f32130_arrow.svg" alt="" class="industry-products_card-arrow"/>
        <h3 class="industry-products_card-heading">${name}</h3>
      </div>
      <div class="industry-products_card-tags">${features.map((feature) => `<div class="industry-products_card-tag">${feature}</div>`).join('')}</div>
    </a>`).join('')}
  </div>
`;

const hrTechProductsStyles = `
<style data-superthincr-hr-products>
.industry-products_grid .industry-products_card {
  text-decoration: none;
}
.industry-products_card .industry-products_card-heading {
  color: #fff;
}
.industry-products_grid .industry-products_card:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 3px;
}
@media (min-width: 992px) {
  .industry-products_wrapper .industry-products_grid {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
  .industry-products_grid .industry-products_card {
    grid-column: span 2;
  }
  .industry-products_grid .industry-products_card:nth-child(4) {
    grid-column: 2 / span 2;
  }
}
</style>`;

const hrWorkCyclesOriginalHero =
  '<img src="https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/69663b102b0145648f19c923_Image%20(1).avif" loading="eager" fetchpriority="high" alt="" sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 940px" srcset="https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/69663b102b0145648f19c923_Image%20(1)-p-500.avif 500w, https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/69663b102b0145648f19c923_Image%20(1)-p-800.avif 800w, https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/69663b102b0145648f19c923_Image%20(1).avif 1702w" class="cs-hero-image"/>';

const hrWorkCyclesAboutPanelStyles = `
<style data-superthincr-eightfold-panel>
.cs-hero-badges-list.ats-badges {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  width: 100%;
  max-width: none;
}
.ats-badges .collection-item-3 {
  width: auto;
  min-width: 150px;
  padding-inline: 20px;
}
.new-case-hero-container:has(.ats-cover) .cs-hero-title-new_rich-text,
.new-case-hero-container:has(.ats-cover) .cs-hero-badges-list,
.cs-hero-image.ats-cover {
  margin-inline: auto;
}
.cs-hero-image.ats-cover {
  aspect-ratio: 16 / 9;
  min-height: 0;
  height: auto;
  overflow: hidden;
}
.ats-cover > img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  scale: 1.022;
}
.cs-about-card .cs_subhero-label-new,
.cs-about-card .cs_subhero-card-value-new {
  text-transform: none !important;
}
.cs-about-card .cs_subhero-card-value-new {
  font-size: 24px !important;
}
.cs-challenges-item-text {
  font-weight: 500 !important;
}
.cs_about-gallery figure:first-child > div {
  position: relative;
}
.superthincr-eightfold-panel-message {
  align-items: center;
  background:
    radial-gradient(circle at 50% 100%, rgba(71, 145, 255, 0.94), transparent 58%),
    linear-gradient(120deg, #310098 0%, #2c12d1 54%, #2439f2 100%);
  border-radius: 2.4rem;
  box-sizing: border-box;
  color: #fff;
  display: flex;
  height: 100%;
  justify-content: center;
  left: 0;
  padding: clamp(2rem, 4vw, 6rem);
  position: absolute;
  top: 0;
  width: 100%;
  z-index: 2;
}
.superthincr-eightfold-panel-message p {
  -webkit-text-fill-color: #fff;
  color: #fff !important;
  font-family: Gordita, Arial, sans-serif !important;
  font-size: clamp(2.6rem, 2.5vw, 3.4rem);
  font-weight: 600 !important;
  letter-spacing: -0.025em;
  line-height: 1.15;
  margin: 0;
  max-width: 20ch;
  opacity: 1 !important;
  text-align: center;
}
.cs_about-gallery figure:nth-child(2) > div {
  aspect-ratio: 3 / 2;
  background: #f4f2ef;
  border-radius: 2.4rem;
  overflow: hidden;
}
.superthincr-eightfold-team-image {
  border-radius: inherit;
  display: block !important;
  height: 100% !important;
  margin: 0 !important;
  object-fit: cover !important;
  object-position: center !important;
  width: 100% !important;
}
.superthincr-ui-layout-feature {
  grid-column: 1 / -1 !important;
  margin: 0;
  max-width: none !important;
  width: 100%;
}
.superthincr-ui-layout-feature > div {
  width: 100%;
}
.superthincr-ui-layout-feature img {
  border-radius: clamp(1rem, 2.4vw, 2.5rem);
  display: block;
  height: auto;
  width: 100%;
}
.cs-web-design_images-rich-text {
  display: grid !important;
  gap: 8px !important;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.cs-web-design_images-rich-text figure {
  line-height: 0 !important;
  margin: 0 !important;
  max-width: none !important;
  width: 100% !important;
}
.cs-web-design_images-rich-text figure:nth-child(odd) {
  grid-column: 1 / span 1 !important;
}
.cs-web-design_images-rich-text figure:nth-child(even) {
  grid-column: 2 / span 1 !important;
}
.cs-web-design_images-rich-text figure.superthincr-ui-layout-feature {
  grid-column: 1 / -1 !important;
}
.cs-web-design_images-rich-text figure > div,
.cs-web-design_images-rich-text img {
  width: 100% !important;
}
.cs-web-design_images-rich-text figure > div {
  display: block;
  line-height: 0;
}
.cs-web-design_images-rich-text img {
  border-radius: clamp(1rem, 2.4vw, 2.5rem);
  display: block;
  height: auto !important;
}
@media (min-width: 768px) {
  .cs-web-design_images-rich-text figure:nth-child(-n + 2) > div {
    height: 100%;
    overflow: hidden;
    border-radius: clamp(1rem, 2.4vw, 2.5rem);
  }
  .cs-web-design_images-rich-text figure:nth-child(-n + 2) img {
    height: 100% !important;
    object-fit: cover;
  }
}
.superthincr-built-growth-composite {
  aspect-ratio: 26 / 15;
  background:
    radial-gradient(70% 78% at 50% 112%, rgba(91, 194, 255, 0.98) 0%, rgba(58, 144, 255, 0.72) 35%, rgba(44, 91, 255, 0) 70%),
    radial-gradient(95% 105% at 84% 30%, #3042ff 0%, rgba(48, 66, 255, 0) 72%),
    linear-gradient(135deg, #3300a8 0%, #2711c8 38%, #2735ff 72%, #1557ff 100%);
  border-radius: 40px;
  overflow: hidden;
  position: relative;
  width: 100%;
}
.cs-web-design_images-rich-text .superthincr-built-growth-composite-base {
  border-radius: 0 !important;
  display: block;
  filter: drop-shadow(0 12px 18px rgba(25, 7, 111, 0.2));
  height: 100% !important;
  inset: 0;
  max-width: none !important;
  object-fit: cover;
  position: absolute;
  width: 100% !important;
}
.superthincr-built-growth-composite-base.is-left {
  clip-path: inset(23.9% 51.2% 0 10.25% round 16px 16px 0 0);
}
.superthincr-built-growth-composite-base.is-right {
  clip-path: inset(10.1% 10.15% 0 51.25% round 16px 16px 0 0);
}
.superthincr-built-growth-screen {
  box-shadow: 16px 0 0 #fff;
  height: 77.055556%;
  left: 5.032051%;
  max-width: 1339px;
  overflow: hidden;
  position: absolute;
  top: 22.944444%;
  width: 42.916667% !important;
  z-index: 1;
}
.cs-web-design_images-rich-text .superthincr-built-growth-screen img {
  border-radius: 0 !important;
  display: block;
  height: auto !important;
  max-width: none !important;
  transform: none !important;
  width: 100% !important;
}
.superthincr-configuration-mockup {
  aspect-ratio: 26 / 15;
  border-radius: clamp(1rem, 2.4vw, 2.5rem);
  overflow: hidden;
  position: relative;
  width: 100%;
}
.cs-web-design_images-rich-text .superthincr-configuration-mockup-base {
  border-radius: 0;
  display: block;
  height: 100% !important;
  object-fit: cover;
  width: 100% !important;
}
.superthincr-configuration-screen {
  background: #fff;
  clip-path: polygon(1.4% 0, 98.6% 0, 100% 100%, 0 100%);
  height: 59.3%;
  left: 21.5%;
  overflow: hidden;
  position: absolute;
  top: 15.2%;
  width: 55.7%;
  z-index: 1;
}
.cs-web-design_images-rich-text .superthincr-configuration-screen img {
  border-radius: 0;
  filter: contrast(1.16) saturate(1.05);
  height: 100% !important;
  image-rendering: -webkit-optimize-contrast;
  object-fit: cover;
  object-position: top left;
  transform: scale(1.42);
  transform-origin: top left;
  width: 100% !important;
}
.superthincr-approval-footer {
  align-items: center;
  background: #fff;
  bottom: 0;
  box-shadow: 0 -0.18rem 0.5rem rgba(17, 24, 39, 0.14);
  box-sizing: border-box;
  color: #455066;
  display: flex;
  font-family: Figtree, Arial, sans-serif;
  font-size: clamp(2px, 0.42vw, 6px);
  font-weight: 600;
  height: 6.5%;
  justify-content: space-between;
  left: 0;
  padding: 0 2.4%;
  position: absolute;
  right: 0;
  z-index: 2;
}
.superthincr-approval-footer-actions {
  align-items: center;
  display: flex;
  gap: 0.3rem;
}
.superthincr-approval-footer-action {
  align-items: center;
  border: 1px solid #0b87bd;
  border-radius: 999px;
  color: #086798;
  display: inline-flex;
  line-height: 1;
  padding: 0.22rem 0.42rem;
  white-space: nowrap;
}
.superthincr-approval-footer-action.is-primary {
  background: #a9edfb;
  border-color: #a9edfb;
  color: #07527a;
}
.superthincr-configuration-notch {
  background: #111;
  border-radius: 0 0 0.35rem 0.35rem;
  height: 2.1%;
  left: 46.2%;
  position: absolute;
  top: 15.15%;
  width: 6.4%;
  z-index: 2;
}
.superthincr-workflow-grid {
  margin-bottom: 0 !important;
  margin-left: 0 !important;
  margin-right: 0 !important;
  margin-top: clamp(1rem, 2.4vw, 2rem) !important;
  max-width: none !important;
  width: 100% !important;
}
.superthincr-workflow-grid > div {
  width: 100% !important;
}
.superthincr-workflow-grid img {
  aspect-ratio: 26 / 15;
  border-radius: clamp(1rem, 2.4vw, 2.5rem);
  display: block;
  height: auto !important;
  object-fit: cover;
  width: 100% !important;
}
@media (max-width: 767px) {
  .cs-web-design_images-rich-text {
    grid-template-columns: 1fr;
  }
  .cs-web-design_images-rich-text figure {
    grid-column: 1 !important;
  }
  .superthincr-eightfold-panel-message {
    border-radius: 1.2rem;
    padding: 1rem;
  }
  .superthincr-eightfold-panel-message p {
    font-size: 1.8rem;
    max-width: 18ch;
  }
  .cs_about-gallery figure:nth-child(2) > div {
    border-radius: 1.2rem;
  }
}
</style>`;

const hrWorkCyclesAboutPanel =
  '<div class="superthincr-eightfold-panel-message"><p>Eightfold found the right talent, but hiring required five other tools.</p></div>';

const hrWorkCyclesTeamImage =
  '<img alt="Four people. Demo in 14 weeks." src="/assets/eightfold-team-demo-v2.png" loading="lazy" class="superthincr-eightfold-team-image">';

const hrWorkCyclesUiLayoutFeature =
  '<figure class="superthincr-ui-layout-feature w-richtext-figure-type-image w-richtext-align-fullwidth" data-rt-type="image" data-rt-align="fullwidth"><div><img alt="Eightfold position and offer creation workflow" src="/assets/eightfold-ui-offer-creation.png" loading="lazy"></div></figure>';

const hrWorkCyclesOfferCreationImage =
  '<img alt="Eightfold applicant tracking system interface displayed on a laptop" src="/assets/eightfold-ui-layout-feature.png" width="auto" height="auto" loading="lazy">';

const hrWorkCyclesBlankScreenImage =
  '<img alt="Blank screen on a blue gradient background" src="/assets/eightfold-ui-blank-screen.png" width="auto" height="auto" loading="lazy">';

const hrWorkCyclesConfigurationMockup =
  '<div class="superthincr-configuration-mockup"><img alt="Laptop mockup" src="https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/6b11a858032b0de109316051_6b11a21f1d83d2e927fd5166_4.avif" loading="lazy" class="superthincr-configuration-mockup-base"><div class="superthincr-configuration-screen"><img alt="Eightfold approval center screen" src="/assets/eightfold-ui-approval-center.png" loading="lazy"><div class="superthincr-approval-footer" aria-hidden="true"><span>Role : Creator</span><span class="superthincr-approval-footer-actions"><span class="superthincr-approval-footer-action">✎&nbsp; Edit offer</span><span class="superthincr-approval-footer-action is-primary">▣&nbsp; Candidate response</span></span></div></div><span class="superthincr-configuration-notch" aria-hidden="true"></span></div>';

const hrWorkCyclesBuiltForGrowthReplacement =
  '<div class="superthincr-built-growth-composite"><img alt="Eightfold position calibration workflow" src="/assets/eightfold-ui-layout-two-page.png" width="12480" height="7200" loading="lazy" class="superthincr-built-growth-composite-base is-left"><img alt="" aria-hidden="true" src="/assets/eightfold-ui-layout-two-page.png" width="12480" height="7200" loading="lazy" class="superthincr-built-growth-composite-base is-right"></div>';

const hrWorkCyclesWorkflowGrid =
  '<figure class="superthincr-workflow-grid w-richtext-figure-type-image w-richtext-align-fullwidth" data-rt-type="image" data-rt-align="fullwidth"><div><img alt="Eightfold recruitment workflow interface overview" src="/assets/eightfold-workflow-grid.png" width="4096" height="2362" loading="lazy"></div></figure>';

const hrWorkCyclesResultsSection =
  '<section class="cs-results-section cs-section"><div class="cs-container-new cs-results-container"><div class="cs-brackets-title-wrapper cs-results-title"><div class="cs-brackets-title-decoration cs-design-system-title-brackets">{/}</div><div class="cs-brackets-title-rich-text cs-results-title w-richtext"><h2><strong><em>Results &amp; impact</em></strong></h2></div></div><div class="collection-list-wrapper-4 w-dyn-list"><div role="list" class="cs-results_grid w-dyn-items"><div role="listitem" class="cs-results_card-wrapper w-dyn-item"><div style="background-color:#f1f8ff" class="cs-results_card"><h3 class="cs-results_card-heading">35%</h3><h4 class="cs-results_card-subheading">FASTER HIRING TARGET</h4><p class="cs-results_card-text">Designed to reduce hiring time through automated workflows, streamlined approvals and offer generation.</p></div></div><div role="listitem" class="cs-results_card-wrapper w-dyn-item"><div style="background-color:#f1f8ff" class="cs-results_card"><h3 class="cs-results_card-heading">5 → 1</h3><h4 class="cs-results_card-subheading">UNIFIED HIRING EXPERIENCE</h4><p class="cs-results_card-text">Consolidated fragmented recruitment workflows into one connected enterprise platform.</p></div></div><div role="listitem" class="cs-results_card-wrapper w-dyn-item"><div style="background-color:#f1f8ff" class="cs-results_card"><h3 class="cs-results_card-heading">2+</h3><h4 class="cs-results_card-subheading">BETA CUSTOMER ADOPTION</h4><p class="cs-results_card-text">Initially rolled out to two enterprise customers under NDA, alongside Eightfold’s internal recruitment team.</p></div></div><div role="listitem" class="cs-results_card-wrapper w-dyn-item"><div style="background-color:#f1f8ff" class="cs-results_card"><h3 class="cs-results_card-heading">4</h3><h4 class="cs-results_card-subheading">EXISTING CUSTOMER REQUESTS</h4><p class="cs-results_card-text">Four existing customers expressed interest in the ATS, demonstrating early demand and upselling potential.</p></div></div></div></div></div></section>';

function removeElementWithClass(html, tagName, className) {
  const escapedClass = className.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const openingTag = new RegExp(
    `<${tagName}\\b[^>]*\\bclass=(['"])[^>]*?\\b${escapedClass}\\b[^>]*?\\1[^>]*>`,
    'i',
  );
  const openingMatch = openingTag.exec(html);
  if (!openingMatch) return html;

  const tag = new RegExp(`<\\/?${tagName}\\b[^>]*>`, 'gi');
  tag.lastIndex = openingMatch.index;
  let depth = 0;
  let match;

  while ((match = tag.exec(html))) {
    if (match[0].startsWith('</')) depth -= 1;
    else depth += 1;

    if (depth === 0) {
      return html.slice(0, openingMatch.index) + html.slice(tag.lastIndex);
    }
  }

  throw new Error(`Could not find closing </${tagName}> for .${className}`);
}

function appendToElementWithClass(html, tagName, className, markup) {
  const escapedClass = className.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const openingTag = new RegExp(
    `<${tagName}\\b[^>]*\\bclass=(['"])[^>]*?\\b${escapedClass}\\b[^>]*?\\1[^>]*>`,
    'i',
  );
  const openingMatch = openingTag.exec(html);
  if (!openingMatch) return html;

  const tag = new RegExp(`<\\/?${tagName}\\b[^>]*>`, 'gi');
  tag.lastIndex = openingMatch.index;
  let depth = 0;
  let match;

  while ((match = tag.exec(html))) {
    if (match[0].startsWith('</')) depth -= 1;
    else depth += 1;

    if (depth === 0) {
      return html.slice(0, match.index) + markup + html.slice(match.index);
    }
  }

  throw new Error(`Could not find closing </${tagName}> for .${className}`);
}

function removeElementContainingText(html, tagName, text) {
  const textIndex = html.indexOf(text);
  if (textIndex === -1) return html;

  const openingIndex = html.lastIndexOf(`<${tagName}`, textIndex);
  if (openingIndex === -1) {
    throw new Error(`Could not find opening <${tagName}> containing "${text}"`);
  }

  const tag = new RegExp(`<\\/?${tagName}\\b[^>]*>`, 'gi');
  tag.lastIndex = openingIndex;
  let depth = 0;
  let match;

  while ((match = tag.exec(html))) {
    if (match[0].startsWith('</')) depth -= 1;
    else depth += 1;

    if (depth === 0) {
      return html.slice(0, openingIndex) + html.slice(tag.lastIndex);
    }
  }

  throw new Error(`Could not find closing </${tagName}> containing "${text}"`);
}

function removeElementWithClassContainingText(html, tagName, className, text) {
  const escapedClass = className.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const openingTag = new RegExp(
    `<${tagName}\\b[^>]*\\bclass=(['"])[^>]*?\\b${escapedClass}\\b[^>]*?\\1[^>]*>`,
    'gi',
  );

  let openingMatch;
  while ((openingMatch = openingTag.exec(html))) {
    const tag = new RegExp(`<\\/?${tagName}\\b[^>]*>`, 'gi');
    tag.lastIndex = openingMatch.index;
    let depth = 0;
    let match;

    while ((match = tag.exec(html))) {
      if (match[0].startsWith('</')) depth -= 1;
      else depth += 1;

      if (depth === 0) {
        const element = html.slice(openingMatch.index, tag.lastIndex);
        if (element.includes(text)) {
          return html.slice(0, openingMatch.index) + html.slice(tag.lastIndex);
        }
        openingTag.lastIndex = tag.lastIndex;
        break;
      }
    }
  }

  return html;
}

export function disableFooterNavigation(html) {
  return html.replace(
    /<a\b(?=[^>]*class="footer_link )[^>]*href="\/(?:solutions|services|industries)\/[^"]+"[^>]*>/g,
    (link) => link.replace(/href="[^"]+"(?: aria-current="page")?/, 'inert aria-disabled="true" style="pointer-events: none;"'),
  );
}

function cleanFooter(html) {
  let cleaned = removeElementWithClassContainingText(
    html,
    'div',
    'footer_navbar-block',
    '<div class="footer_content-label">Company</div>',
  );

  cleaned = removeElementWithClass(cleaned, 'div', 'footer_socials');
  cleaned = removeElementWithClass(cleaned, 'div', 'footer_policy-terms');

  for (const industry of ['fintech', 'healthcare', 'cybersecurity']) {
    const footerIndustryLink = new RegExp(
      `<a\\b(?=[^>]*\\bhref="/industries/${industry}")(?=[^>]*\\bclass="[^"]*\\bfooter_link\\b[^"]*")[^>]*>[\\s\\S]*?<\\/a>`,
      'gi',
    );
    cleaned = cleaned.replace(footerIndustryLink, '');
  }

  return cleaned;
}

function removeLandingPageSections(html) {
  const targets = [
    ['section', 'home-results-section'],
    ['section', 'home-about-section'],
    ['section', 'home-experience-section'],
    ['div', 'home-about-bottom'],
    ['div', 'home-about-ai'],
    ['section', 'home-awards-section'],
    ['section', 'home-blog-section'],
    ['div', 'home-ready-to-scale__logos'],
    ['div', 'footer_awards'],
    ['div', 'footer_company-location'],
  ];

  const withoutClassTargets = targets.reduce(
    (result, [tagName, className]) => removeElementWithClass(result, tagName, className),
    html,
  );

  return removeElementContainingText(
    withoutClassTargets,
    'section',
    'Join 250+ companies',
  );
}

const hrRelatedCases = [
  {
    name: 'Eightfold Applicant Tracking System (ATS)',
    href: '/works/hrworkcycles',
    cover: 'eightfold-ats-laptop-cover.png',
    description: 'Hiring teams manage candidates, approvals and offers in one place.',
  },
  {
    name: 'Eightfold TA Dashboards',
    href: '/case/ta-dashboards',
    cover: 'ta-dashboards-dark-laptop-card-v2.png?v=1',
    description: 'Four role-based dashboards help hiring teams spot delays and prioritize tasks.',
  },
  {
    name: 'Eightfold AI Recruiter',
    href: '/case/gradwork',
    cover: 'gradwork-ai-recruiter-laptop-screen-mockup-v2.png?v=1',
    description: 'Recruiters use AI to source candidates, screen applications and schedule interviews.',
  },
  {
    name: 'Eightfold Career Planner',
    href: '/case/qtalent',
    cover: 'qtalent-career-planner-purple-4k.png?v=2',
    description: 'Employees explore career paths and see which skills they need for their next role.',
  },
  {
    name: 'Eightfold Career Hub',
    href: '/case/sinta',
    cover: 'sinta-career-hub-laptop-mockup-4k.png?v=2',
    description: 'Employees find internal jobs and projects that match their skills and interests.',
  },
];

function relatedHrSlides(currentPath) {
  return hrRelatedCases.filter(project => project.href !== currentPath).map(({ name, href, cover, description }) => `
  <div role="listitem" class="works-feed_cms-item swiper-slide w-dyn-item">
    <div class="works-feed_cms-item-link">
      <div class="works-feed_item-images is-case-page"><img loading="lazy" alt="" src="/assets/${cover}" class="works-feed_item-image is-case"/></div>
      <div class="works-feed_item-info">
        <div class="works-feed_item-info-main">
          <h3 class="works-feed_item-title">${name}</h3>
          <p class="works-feed_item-details">${description}</p>
        </div>
        <div class="works-feed_item-tags">
          <div class="works-feed_item-tag"><div class="works-feed_item-tag-text">HR Tech</div></div>
          <div class="works-feed_item-tag"><div class="works-feed_item-tag-text">UI/UX Design</div></div>
        </div>
      </div>
      <a aria-label="View ${name} case study" href="${href}" class="works-feed_cms-item-link-overlay w-inline-block"></a>
    </div>
  </div>`).join('');

}

function removeHrWorkCyclesSections(html) {
  const targets = [
    ['div', 'summarise-ai-buttons-wrapper'],
    ['section', 'cs-process-section'],
    ['section', 'cs-flow-section'],
    ['section', 'cs-wireframing-section'],
    ['section', 'cs-moodboard-section'],
    ['section', 'cs-redesign-section'],
    ['section', 'cs-graphic-design-section'],
    ['section', 'cs-design-system-section'],
    ['div', 'footer_awards'],
    ['div', 'footer_company-location'],
  ];

  let updated = targets.reduce(
    (result, [tagName, className]) => removeElementWithClass(result, tagName, className),
    html,
  );

  updated = removeElementWithClassContainingText(
    updated,
    'div',
    'cs_about-gallery',
    '<figure',
  );

  updated = removeElementWithClass(
    updated,
    'figure',
    'superthincr-brand-guidelines-visual',
  );
  updated = removeElementWithClass(
    updated,
    'div',
    'superthincr-brand-guidelines-visual',
  );
  updated = removeElementWithClass(
    updated,
    'div',
    'superthincr-ui-layout-feature-container',
  );
  updated = removeElementWithClass(
    updated,
    'figure',
    'superthincr-ui-layout-feature',
  );
  updated = removeElementWithClass(
    updated,
    'div',
    'superthincr-workflow-grid-container',
  );
  updated = removeElementWithClass(
    updated,
    'figure',
    'superthincr-workflow-grid',
  );
  for (const removedLayout of [
    'class="superthincr-configuration-mockup"',
    '6b11a858032b0de109316051_6b11a21f1d83d2e927fd5166_4.avif',
    'class="superthincr-built-growth-composite"',
    '6b11a858032b0de109316057_6b11a224933e79e2e96cf126_5.avif',
  ]) {
    updated = removeElementWithClassContainingText(
      updated,
      'figure',
      'w-richtext-figure-type-image',
      removedLayout,
    );
  }
  updated = updated.replace(
    /<figure\b(?=[^>]*data-rt-max-width="(?:1560|3120)px")[^>]*>[\s\S]*?<\/figure>/g,
    '',
  );
  updated = updated.replace(
    /<figure\b(?=[^>]*data-rt-max-width="3120px")[\s\S]*?(?=<\/div><\/div><\/section><section class="cs-results-section)/,
    '',
  );
  const resultsMarker = '<!--superthincr-results-marker-->';
  if (updated.includes(hrWorkCyclesResultsSection)) {
    updated = updated.replace(hrWorkCyclesResultsSection, resultsMarker);
  }
  updated = updated.replaceAll(hrWorkCyclesResultsSection, '');
  while (updated.includes('class="cs-results_card-wrapper')) {
    updated = removeElementWithClass(
      updated,
      'div',
      'cs-results_card-wrapper',
    );
  }
  updated = updated
    .replace(/<style data-superthincr-hr-hero>[\s\S]*?<\/style>/, '')
    .replace(
      /<div class="cs-hero-image superthincr-eightfold-message"[^>]*>[\s\S]*?<\/div>/,
      hrWorkCyclesOriginalHero,
    );

  if (updated.includes('data-superthincr-eightfold-panel')) {
    updated = updated.replace(
      /<style data-superthincr-eightfold-panel>[\s\S]*?<\/style>/,
      hrWorkCyclesAboutPanelStyles.trim(),
    );
  } else {
    updated = updated.replace(
      '</head>',
      `${hrWorkCyclesAboutPanelStyles}</head>`,
    );
  }

  if (updated.includes('<div class="superthincr-eightfold-panel-message"')) {
    updated = updated.replace(
      /<div class="superthincr-eightfold-panel-message"[^>]*>[\s\S]*?<\/div>/,
      hrWorkCyclesAboutPanel,
    );
  } else {
    updated = updated.replace(
      /(<img\b(?=[^>]*6b11a857032b0de109315ffd_6b11a1ead20bc9d2ee98fb3c_Frame%25201991422618\.avif)[^>]*>)/,
      `$1${hrWorkCyclesAboutPanel}`,
    );
  }

  if (updated.includes('class="superthincr-eightfold-team-image"')) {
    updated = updated.replace(
      /<img\b(?=[^>]*\bclass="[^"]*\bsuperthincr-eightfold-team-image\b[^"]*")[^>]*>/,
      hrWorkCyclesTeamImage,
    );
  } else {
    updated = updated.replace(
      /<img\b(?=[^>]*6b11a857032b0de109315ffa_6b11a1f11d83d2e927fd4100_Frame%25201991422619\.avif)[^>]*>/,
      hrWorkCyclesTeamImage,
    );
  }

  updated = removeElementWithClassContainingText(
    updated,
    'figure',
    'w-richtext-figure-type-image',
    '/assets/eightfold-ui-positions.png',
  );

  updated = updated.replace(
    '<div class="cs-web-design_images-rich-text w-richtext">',
    `${hrWorkCyclesWorkflowGrid}<div class="cs-web-design_images-rich-text w-richtext">`,
  );
  if (updated.includes('/assets/eightfold-ui-offer-creation.png')) {
    updated = updated.replace(
      /<img\b(?=[^>]*src="\/assets\/eightfold-ui-offer-creation\.png")[^>]*>/,
      hrWorkCyclesOfferCreationImage,
    );
  } else {
    updated = updated.replace(
      /<img\b(?=[^>]*6b11a858032b0de109316054_6b11a21445b6f352240c859f_Frame%25201991422618\.avif)[^>]*>/,
      hrWorkCyclesOfferCreationImage,
    );
  }
  if (updated.includes('/assets/eightfold-ui-blank-screen.png')) {
    updated = updated.replace(
      /<img\b(?=[^>]*src="\/assets\/eightfold-ui-blank-screen\.png")[^>]*>/,
      hrWorkCyclesBlankScreenImage,
    );
  } else {
    updated = updated.replace(
      /<img\b(?=[^>]*6b11a858032b0de10931604c_6b11a218f39944eca0f5e901_Frame%25201991422619\.avif)[^>]*>/,
      hrWorkCyclesBlankScreenImage,
    );
  }
  if (updated.includes('class="superthincr-ui-layout-feature')) {
    updated = updated.replace(
      /<figure\b(?=[^>]*class="[^"]*\bsuperthincr-ui-layout-feature\b[^"]*")[\s\S]*?<\/figure>/,
      hrWorkCyclesUiLayoutFeature,
    );
  } else {
    updated = appendToElementWithClass(
      updated,
      'div',
      'cs-web-design_images-rich-text',
      hrWorkCyclesUiLayoutFeature,
    );
  }
  if (updated.includes(resultsMarker)) {
    updated = updated.replace(
      resultsMarker,
      hrWorkCyclesResultsSection,
    );
  } else {
    updated = updated.replace(
      '<section class="cs-section is-dark',
      `${hrWorkCyclesResultsSection}<section class="cs-section is-dark`,
    );
  }
  return updated.replace(
    /class="cs-section is-dark superthincr-related-cases-dimmed"(?:\s+inert)?(?:\s+aria-disabled="true")?/,
    'class="cs-section is-dark"',
  );
}

function disableLandingPageServiceLinks(html) {
  const normalized = html.replaceAll(
    'data-superthincr-static-service class="home-services-content-item-link is-static" style="cursor:default;pointer-events:none"',
    'data-superthincr-static-service class="home-services-content-item-link is-static" style="cursor:default;pointer-events:none;color:#141515"',
  );

  return normalized.replace(
    /<a\b[^>]*\bclass="([^"]*\bhome-services-content-item-link\b[^"]*)"[^>]*>([\s\S]*?)<\/a>/gi,
    function(_match, classes, content) {
      const staticClasses = classes
        .split(/\s+/)
        .filter((className) => className && className !== 'w-inline-block')
        .join(' ');
      const textOnlyContent = content.replace(
        /<div\b[^>]*\bclass="[^"]*\bhome-services-content-item-icon\b[^"]*"[^>]*>[\s\S]*?<\/div>/i,
        '',
      );
      return `<div data-superthincr-static-service class="${staticClasses} is-static" style="cursor:default;pointer-events:none;color:#141515">${textOnlyContent}</div>`;
    },
  );
}

function removeNavbarDropdownByLabel(html, label) {
  const labelMarkup = `<div class="navbar_link-title">${label}</div>`;
  let updated = html;

  while (updated.includes(labelMarkup)) {
    const labelIndex = updated.indexOf(labelMarkup);
    let openingIndex = updated.lastIndexOf('<div', labelIndex);

    while (openingIndex !== -1) {
      const openingEnd = updated.indexOf('>', openingIndex);
      const openingTag = updated.slice(openingIndex, openingEnd + 1);
      if (
        /class="[^"]*\bnavbar_link-main\b[^"]*\bw-dropdown\b[^"]*"/.test(
          openingTag,
        )
      ) {
        break;
      }
      openingIndex = updated.lastIndexOf('<div', openingIndex - 1);
    }

    if (openingIndex === -1) break;

    const divTag = /<\/?div\b[^>]*>/gi;
    divTag.lastIndex = openingIndex;
    let depth = 0;
    let closingEnd = -1;
    let match;

    while ((match = divTag.exec(updated))) {
      depth += match[0].startsWith('</') ? -1 : 1;
      if (depth === 0) {
        closingEnd = divTag.lastIndex;
        break;
      }
    }

    if (closingEnd === -1) break;
    updated = updated.slice(0, openingIndex) + updated.slice(closingEnd);
  }

  return updated;
}

function removeNavbarIndustryLinks(html) {
  let updated = html;
  for (const industry of ['fintech', 'healthcare', 'cybersecurity']) {
    const link = new RegExp(
      `<a\\b(?=[^>]*\\bhref="/industries/${industry}")(?=[^>]*\\bclass="[^"]*\\bnavbar_dropmenu-link\\b[^"]*")[^>]*>[\\s\\S]*?<\\/a>`,
      'gi',
    );
    updated = updated.replace(link, '');
  }
  return updated;
}

function markNavbarIndustryMenus(html) {
  return html.replace(
    /<nav\s+class="([^"]*\bnavbar_dropmenu\b[^"]*)"([^>]*)>([\s\S]*?)<\/nav>/gi,
    function(match, classes, attributes, content) {
      if (!content.includes('href="/industries/ai"')) return match;
      const markedClasses = classes.includes('superthincr-industries-grid')
        ? classes
        : `${classes} superthincr-industries-grid`;
      return `<nav class="${markedClasses}"${attributes}>${content}</nav>`;
    },
  );
}

export function applyCaseHeroTypography(html) {
  const stylesheet = '<link rel="stylesheet" href="/assets/case-hero-title.css">';
  if (html.includes(stylesheet) || !/class="(?:cs_hero-content|cs-hero-title-new_rich-text)\b/.test(html)) return html;
  return html.replace('</head>', stylesheet + '\n</head>');
}

export function applyBranding(
  html,
  {
    landingPage = false,
    hrTechPage = false,
    hrWorkCyclesPage = false,
    sintaCasePage = false,
    taDashboardsCasePage = false,
    qtalentCasePage = false,
    gradworkCasePage = false,
  } = {},
) {
  let branded = html
    .replaceAll('AROUNDA', 'SUPERTHINCR')
    .replaceAll('Arounda', 'Superthincr')
    .replaceAll('info@arounda.agency', 'hello@superthincr.com')
    .replaceAll('info@superthincr.agency', 'hello@superthincr.com')
    .replaceAll('© 2016–2026', '© 2026')
    .replaceAll(
      'Works closely with reputable brands, businesses and fortune 500 companies',
      'Works closely with reputable brands, businesses and fortune companies',
    )
    .replace(
      /<a\b(?=[^>]*\bhref="\/blog")(?=[^>]*\bclass="[^"]*\bnavbar_link-main\b[^"]*")[^>]*>[\s\S]*?<\/a>/gi,
      '',
    );

  let rawTextTag = '';
  branded = branded.replace(/<[^>]+>|[^<]+/g, function(token){
    if (token.startsWith('<')) {
      const tag = token.match(/^<\/?\s*([a-z0-9-]+)/i);
      const name = tag ? tag[1].toLowerCase() : '';
      if (token.startsWith('</') && name === rawTextTag) rawTextTag = '';
      else if (!token.startsWith('</') && (name === 'script' || name === 'style')) rawTextTag = name;
      return token;
    }
    if (rawTextTag) return token;
    return token
      .replaceAll('arounda.agency', 'superthincr.agency')
      .replace(/\barounda\b/g, 'superthincr');
  });

  branded = markNavbarIndustryMenus(removeNavbarIndustryLinks(branded));

  branded = branded.replace(/\b(alt|title|aria-label|aria-description)=(['"])(.*?)\2/gi, function(match, attribute, quote, value){
    return `${attribute}=${quote}${value.replace(/arounda/gi, 'superthincr')}${quote}`;
  });

  branded = disableFooterNavigation(cleanFooter(branded));

  if (hrTechPage) {
    branded = branded.replace(
      /<a\b[^>]*class="button-primary [^"]*"[^>]*>[\s\S]*?<\/a>/g,
      (button) => {
        const label = button.match(/<div class="button-primary_text[^"]*">([^<]+)<\/div>/)?.[1].trim();
        if (!['Book a Call', 'Check Portfolio', 'Discuss partnership', 'Explore all HR Tech Cases'].includes(label)) return button;
        return button.replace(/^<a href="[^"]+"/, '<a inert aria-disabled="true" style="pointer-events: none;"');
      },
    );
  }
  if (hrTechPage && !branded.includes('data-superthincr-ta-cover')) {
      branded = branded.replace('</head>', `<style data-superthincr-ta-cover>
.cs_subhero-content .cs_subhero-banner:has(> .ta-laptop),
.industry-case_image-wrapper:has(> .ta-laptop) {
  max-height: none;
  aspect-ratio: 1.42;
  overflow: hidden;
  align-items: flex-start;
}
.cs_subhero-banner .ta-laptop,
.industry-case_image-wrapper .ta-laptop {
  display: block;
  position: relative;
  container-type: inline-size;
  width: 100%;
  height: auto;
  aspect-ratio: 1308 / 1202;
  flex: none;
  scale: 1.1;
  transform-origin: 50% 12%;
}
.ta-laptop > img {
  display: block;
  width: 100%;
}
/* Match the dashboard to the four corners of the angled display. */
.ta-laptop::after {
  content: "";
  position: absolute;
  inset: 27.62% auto auto 10.24%;
  width: 100%;
  height: 100%;
  background: url("/assets/sinta-eightfold-dashboard-mockup-readable.png") 50% 44.72% / 186.6% 163% no-repeat;
  clip-path: polygon(0 3%, 1% 0, 45% 0, 45% 3.6%, 57% 3.6%, 57% 0, 99% 0, 100% 2%, 100% 100%, 0 100%);
  transform-origin: top left;
  transform: perspective(100cqw) matrix3d(
    .589064, -.167145, -.06129, 0,
    .111011, .422532, -.03742, 0,
    0, 0, 1, 0,
    0, 0, 0, 1);
}
</style>\n</head>`);
    }
  if (hrTechPage) {
    if (!branded.includes('data-superthincr-ats-cover')) {
      branded = branded.replace('</head>', `<style data-superthincr-ats-cover>
.industry-case_image-wrapper:has(> img[src="/assets/eightfold-ats-laptop-cover.png"]) {
  max-height: none;
  aspect-ratio: 16 / 9;
}
.industry-case_image[src="/assets/eightfold-ats-laptop-cover.png"] {
  width: 100%;
  height: 100%;
  object-fit: cover;
  scale: 1.022;
}
</style>\n</head>`);
    }
    if (!branded.includes('data-superthincr-hr-intro')) {
      branded = branded.replace('</head>', `<style data-superthincr-hr-intro>
@media (min-width: 992px) {
  .industry-hero_lb .industry-hero_text {
    width: 43em;
    max-width: calc(100vw - 128px);
    text-wrap: balance;
  }
}
</style>\n</head>`);
    }
    branded = branded.replace(
      '<div class="industry-hero_testimonials">',
      '<div class="industry-hero_testimonials" inert style="visibility: hidden !important;">',
    );
    branded = removeElementWithClassContainingText(branded, 'div', 'hero_social-proof-bottom', '80+ reviews on');
    branded = removeElementWithClass(branded, 'div', 'home-ready-to-scale__logos');
    branded = branded
      .replace(/<section\b[^>]*\bdata-wf--section-how--variant="base"[^>]*>[\s\S]*?<\/section>/, '')
      .replace(/<section class="section services-blog_section">[\s\S]*?<\/section>/, '');
    branded = removeElementWithClass(branded, 'div', 'ref-faq_banner-avatar-wrapper');
    branded = branded
      .replace('<div class="ref-faq_banner-credentials">', `<div class="ref-faq_banner-avatar-wrapper">
        <a href="https://www.linkedin.com/in/umesh-d/" target="_blank" rel="noopener noreferrer" aria-label="Umesh Dinde on LinkedIn" class="contact-hero_person-card_component w-inline-block">
          <div class="contact-hero_persone-card-image-wrapper">
            <div class="contact-hero_persone-image-wrapper"><img src="/assets/umesh-dinde.png" loading="lazy" alt="Umesh Dinde" class="contact-hero_persone-image"/></div>
            <div class="contact-hero_persone-link"><img src="https://cdn.prod.website-files.com/65647bbe0d57c8abad78e939/65c4a65ae8fbac9c303c40ce_contact-people-linkedin.svg" loading="lazy" alt="" class="contact-hero_people-link-icon"/></div>
          </div>
        </a>
      </div><div class="ref-faq_banner-credentials">`)
      .replace('<div class="ref-faq_banner-name">Vladislav Gavriluk</div>', '<div class="ref-faq_banner-name">Umesh Dinde</div>')
      .replace('<div class="ref-faq_banner-role">Founder &amp; CEO</div>', '<div class="ref-faq_banner-role">Founder</div>')
      .replace(
        /<p class="ref-faq_text">[^<]*<\/p>/,
        '<p class="ref-faq_text">“I’d love to hear where your users get stuck. Let’s talk about what they’re trying to do and how we can make it easier together.”</p>',
      );
    branded = removeElementWithClass(branded, 'div', 'footer_awards');
    branded = removeElementWithClass(branded, 'div', 'footer_company-location');
    branded = branded.replace(
      /(<section\b[^>]*>\s*<div\b[^>]*>\s*<div class="industry-products_wrapper">)[\s\S]*?(<\/div><\/div><img\b[^>]*\bclass="industry-products_bg"[^>]*>\s*<\/section>)/,
      (_section, opening, closing) => `${opening}${hrTechProductsMarkup}${closing}`,
    );
    if (!branded.includes('data-superthincr-hr-products')) {
      branded = branded.replace('</head>', `${hrTechProductsStyles}\n</head>`);
    }
    branded = branded.replace(
      /<section\b[^>]*>\s*<div\b[^>]*\bclass="[^"]*\bindustry-reviews_container\b[^"]*"[^>]*>[\s\S]*?<\/section>/,
      '',
    );
    branded = branded.replace(
      /<section\b[^>]*\bdata-wf--section-partners--variant="is-hr-tech"[^>]*>[\s\S]*?<\/section>/,
      '',
    );
    branded = branded.replace(
      /<section\b[^>]*>\s*<div\b[^>]*>\s*<div\s+class="industry-why_wrapper">[\s\S]*?<\/section>/,
      '',
    );
    branded = branded
      .replace(
        /<section\b[^>]*>\s*<div\b[^>]*>\s*<div\s+class="industry-process_main-wrapper">[\s\S]*?<\/section>/,
        '',
      )
      .replace(/<!-- process section scroll animation -->\s*<script>[\s\S]*?<\/script>/, '');
    branded = branded.replace(
      /<section\b[^>]*\bdata-wf--section-results--variant="is-saas"[^>]*>[\s\S]*?<\/section>/,
      '',
    );
    branded = branded
      .replace(/<section class="section superthincr-hr-metrics"[^>]*>[\s\S]*?<\/section>/, '')
      .replace(/<style data-superthincr-hr-metrics>[\s\S]*?<\/style>/, '')
      .replace(
        /(<div class="home-ready-to-scale__card-title[^"]*">)[^<]*<\/div>/,
        '$1Hire one design partner who fixes complexity instead of managing around it.</div>',
      )
      .replace(
        /(<p class="home-ready-to-scale__card-text[^"]*">)[^<]*<\/p>/,
        '$1Bring us a hiring step that slows your team down or makes candidates drop out. We’ll find where people get stuck and redesign that step with you. Try us free for 3 days.</p>',
      );
    branded = branded.replace(
      /<div class="industry-hero_tags">[\s\S]*?<\/div>(?=<div class="industry-h1-rich)/,
      '<div class="industry-hero_tags"><div class="industry-hero_tag">Applicant Tracking (ATS)</div><div class="industry-hero_tag">TA Dashboards</div><div class="industry-hero_tag">AI Recruiter</div><div class="industry-hero_tag">Career Planner &amp; Hub</div></div>',
    );
    branded = branded.replace(
      /<p class="industry-hero_text">[\s\S]*?<\/p>/,
      '<p class="industry-hero_text">We design connected HR experiences across applicant tracking, talent acquisition dashboards, AI recruiting, career planning, and internal mobility, helping recruiters, hiring teams, and employees make faster, more informed decisions.</p>',
    );
    branded = branded.replace(
      /<div class="trusted_logos">[\s\S]*?<\/div>(?=\s*<\/fieldset>)/,
      `<div class="trusted_logos">${hrTechAdditionalTrustedLogos}</div>`,
    );
    branded = branded.replace(
      '<h3><em>UI/UX Design and Branding</em> for HR Platform</h3>',
      '<h3>Eightfold Applicant Tracking System (ATS)</h3>',
    );
    branded = branded
      .replace(
        'Results we helped HRWorkCycles achieve',
        'Results &amp; impact',
      )
      .replace(
        '+28% conversion from demo to active usage',
        '35% faster hiring target',
      )
      .replace(
        '91% user satisfaction score',
        '5 disconnected tools unified into 1 hiring platform',
      )
      .replace(
        '+35% brand recognition across the product suite 2 Behance Awards (UI Design, Experience Desig',
        '2+ beta customers adopted it, with 4 more requesting access',
      );
    branded = branded
      .replace(
        '<h3><em>Web and Mobile App Design</em> for a recruitment platform</h3>',
        '<h3>Eightfold AI Recruiter</h3>',
      )
      .replace(
        '<h3><em>HR Platform Design</em></h3>',
        '<h3>Eightfold Career Planner</h3>',
      )
      .replace(
        'data-superthincr-duplicated-mvp-case',
        'data-superthincr-career-hub-case',
      );

    const extractIndustryCaseAt = (start) => {
      if (start === -1) return null;
      const divTag = /<\/?div\b[^>]*>/g;
      divTag.lastIndex = start;
      let depth = 0;
      let match;
      while ((match = divTag.exec(branded))) {
        depth += match[0].startsWith('</') ? -1 : 1;
        if (depth === 0) {
          return { start, end: divTag.lastIndex, markup: branded.slice(start, divTag.lastIndex) };
        }
      }
      return null;
    };
    const extractIndustryCase = (headingMarkup) => {
      const headingIndex = branded.indexOf(headingMarkup);
      return headingIndex === -1
        ? null
        : extractIndustryCaseAt(branded.lastIndexOf('<div class="industry_case"', headingIndex));
    };

    const applicantTrackingCase = extractIndustryCase(
      '<h3>Eightfold Applicant Tracking System (ATS)</h3>',
    );
    if (applicantTrackingCase) {
      const applicantTrackingMarkup = applicantTrackingCase.markup
        .replace(
          /<img\b[^>]*class="industry-case_image"[^>]*>/,
          '<img loading="lazy" src="/assets/eightfold-ats-laptop-cover.png" alt="Eightfold ATS position creation screen on a laptop" class="industry-case_image">',
        )
        .replace(
          '<div class="industry-case_tag"><div>Branding</div></div>',
          '<div class="industry-case_tag"><div>Product design</div></div>',
        )
        .replace(
          /<div class="industry-case_tag is-flag"><img\b[^>]*><\/div>/,
          '',
        );
      branded = `${branded.slice(0, applicantTrackingCase.start)}${applicantTrackingMarkup}${branded.slice(applicantTrackingCase.end)}`;
    }

    const mvpCaseHeading = '<h3><em>MVP Design </em>for  an HR platform</h3>';
    const mvpCase = extractIndustryCase(mvpCaseHeading);
    const careerPlannerCase = extractIndustryCase('<h3>Eightfold Career Planner</h3>');
    if (mvpCase && careerPlannerCase && !branded.includes('data-superthincr-career-hub-case')) {
      const careerHubCaseMarkup = mvpCase.markup
        .replace(
          '<div class="industry_case">',
          '<div class="industry_case" data-superthincr-career-hub-case>',
        )
        .replace(mvpCaseHeading, '<h3>Eightfold Career Hub</h3>');
      branded = `${branded.slice(0, careerPlannerCase.end)}${careerHubCaseMarkup}${branded.slice(careerPlannerCase.end)}`;
    }

    const taDashboardsCase = extractIndustryCase(mvpCaseHeading);
    if (taDashboardsCase) {
      const taDashboardsMarkup = taDashboardsCase.markup
        .replace(mvpCaseHeading, '<h3>Eightfold TA Dashboards</h3>')
        .replaceAll('href="/case/sinta"', 'href="/case/ta-dashboards"');
      branded = `${branded.slice(0, taDashboardsCase.start)}${taDashboardsMarkup}${branded.slice(taDashboardsCase.end)}`;
    }

    const normalizedTaDashboardsCase = extractIndustryCase('<h3>Eightfold TA Dashboards</h3>');
    if (normalizedTaDashboardsCase) {
      const normalizedTaDashboardsMarkup = normalizedTaDashboardsCase.markup
        .replaceAll('href="/case/sinta"', 'href="/case/ta-dashboards"')
        .replace(
          'Sinta&#x27;s business goals, which our solutions helped achieve',
          'Talent acquisition goals these dashboards helped achieve',
        )
        .replace(
          '<div class="industry-case_tag"><div>Website design</div></div>',
          '<div class="industry-case_tag"><div>Dashboard design</div></div>',
        )
        .replace(
          /<div class="industry-case_tag is-flag"><img\b[^>]*><\/div>/,
          '',
        )
        .replace(
          'Talent acquisition goals these dashboards helped achieve',
          'Results &amp; impact',
        )
        .replace('Unified user experience', '4 role-based dashboards designed')
        .replace('Distinctive design', '1 unified end-to-end recruitment flow')
        .replace('Unique functionality', '1-click access to underlying hiring data')
        .replace('Focus on usability', '24-week customer-validated redesign')
        .replace(
          /<img\b[^>]*\bclass="industry-case_image"[^>]*>/,
          '<span class="industry-case_image ta-laptop"><img loading="lazy" src="/assets/ta-dashboards-dark-laptop-card-v2.png?v=1" alt="Eightfold talent acquisition dashboard displayed on a dark laptop mockup"></span>',
        );
      branded = `${branded.slice(0, normalizedTaDashboardsCase.start)}${normalizedTaDashboardsMarkup}${branded.slice(normalizedTaDashboardsCase.end)}`;
    }

    const aiRecruiterCase = extractIndustryCase('<h3>Eightfold AI Recruiter</h3>');
    if (aiRecruiterCase) {
      const aiRecruiterMarkup = aiRecruiterCase.markup
        .replace(
          '<div class="industry-case_tag"><div>Web app design</div></div>',
          '<div class="industry-case_tag"><div>Website design</div></div>',
        )
        .replace(
          /<div class="industry-case_tag is-flag"><img\b[^>]*><\/div>/,
          '',
        )
        .replace('Results we helped Gradwork achieve', 'Results &amp; impact')
        .replace('35% improved customer reach', '60% reduced manual workload')
        .replace('5% user engagement rate', '40% faster hiring cycles')
        .replace('4% conversion rate', '35% lower recruitment costs')
        .replace('80% user satisfaction rate', '50% faster interview coordination')
        .replace(
          /<img\b[^>]*\bclass="industry-case_image"[^>]*>/,
          '<img loading="lazy" src="/assets/gradwork-ai-recruiter-laptop-screen-mockup-v2.png?v=1" alt="Eightfold AI Recruiter interface displayed on a laptop" class="industry-case_image">',
        );
      branded = `${branded.slice(0, aiRecruiterCase.start)}${aiRecruiterMarkup}${branded.slice(aiRecruiterCase.end)}`;
    }

    const careerPlannerCaseCard = extractIndustryCase('<h3>Eightfold Career Planner</h3>');
    if (careerPlannerCaseCard) {
      const careerPlannerMarkup = careerPlannerCaseCard.markup
        .replace(
          '<div class="industry-case_tag"><div>UI/UX design</div></div>',
          '<div class="industry-case_tag"><div>Interaction design</div></div>',
        )
        .replace(
          '<div class="industry-case_tag"><div>Website design</div></div>',
          '<div class="industry-case_tag"><div>UX strategy</div></div><div class="industry-case_tag"><div>Product design</div></div>',
        )
        .replace(
          /<div class="industry-case_tag is-flag"><img\b[^>]*><\/div>/,
          '',
        )
        .replace('Results we helped QTalent achieve', 'Results &amp; impact')
        .replace('45% increased popularity among recruiters', '+45% increased career exploration')
        .replace('+52% professional community expansion', '+38% growth in internal job applications')
        .replace('x2 talent base growth', '2.4× higher development plan adoption')
        .replace('x3,5 traffic and engagement boost', '1.8× improved employee engagement')
        .replace(
          /<img\b[^>]*\bclass="industry-case_image"[^>]*>/,
          '<img loading="lazy" src="/assets/qtalent-career-planner-purple-4k.png?v=2" alt="Career Planner role details displayed on a laptop against a purple background" class="industry-case_image">',
        );
      branded = `${branded.slice(0, careerPlannerCaseCard.start)}${careerPlannerMarkup}${branded.slice(careerPlannerCaseCard.end)}`;
    }

    const careerHubMarkerIndex = branded.indexOf('data-superthincr-career-hub-case');
    const careerHubCase = extractIndustryCaseAt(
      branded.lastIndexOf('<div class="industry_case"', careerHubMarkerIndex),
    );
    if (careerHubCase) {
      const careerHubMarkup = careerHubCase.markup
        .replace(mvpCaseHeading, '<h3>Eightfold Career Hub</h3>')
        .replace('<h3>Eightfold TA Dashboards</h3>', '<h3>Eightfold Career Hub</h3>')
        .replaceAll('href="/case/ta-dashboards"', 'href="/case/sinta"')
        .replace(
          '<div class="industry-case_tag"><div>Website design</div></div>',
          '',
        )
        .replace(
          /<div class="industry-case_tag is-flag"><img\b[^>]*><\/div>/,
          '',
        )
        .replace(
          'Sinta&#x27;s business goals, which our solutions helped achieve',
          'Results &amp; impact',
        )
        .replace('Unified user experience', '+42% higher onboarding completion')
        .replace('Distinctive design', '+58% increased opportunity discovery')
        .replace('Unique functionality', '2.5× growth in project participation')
        .replace('Focus on usability', '1.8× higher employee engagement')
        .replace(
          /<img\b[^>]*\bclass="industry-case_image"[^>]*>/,
          '<img loading="lazy" src="/assets/sinta-career-hub-laptop-mockup-4k.png?v=2" alt="Eightfold Career Hub interface displayed on a laptop" class="industry-case_image">',
        );
      branded = `${branded.slice(0, careerHubCase.start)}${careerHubMarkup}${branded.slice(careerHubCase.end)}`;
    }
  }

  if (sintaCasePage) {
    if (branded.includes('data-superthincr-sinta-polish')) {
      branded = branded.replace(
        /<style data-superthincr-sinta-polish>[\s\S]*?<\/style>/,
        sintaCasePolishStyles.trim(),
      );
    } else {
      branded = branded.replace('</head>', `${sintaCasePolishStyles}</head>`);
    }
    branded = branded.replace(
      '<body class="body">',
      '<body class="body superthincr-sinta-case">',
    );
    branded = branded.replace(
      '<div class="breadcrumbs_link is-current is-third">Sinta</div>',
      '<div class="breadcrumbs_link is-current is-third">CAREER HUB</div>',
    );
    branded = branded.replace(
      '<div class="breadcrumbs_link is-current is-third">TA DASHBAORD</div>',
      '<div class="breadcrumbs_link is-current is-third">CAREER HUB</div>',
    );
    branded = branded.replace(
      /<img\b(?=[^>]*\bclass="cs_subhero-banner")[^>]*>/i,
      '<img src="/assets/sinta-career-hub-laptop-mockup-4k.png?v=1" loading="eager" fetchpriority="high" alt="Eightfold Career Hub interface displayed on a laptop" class="cs_subhero-banner">',
    );
    branded = branded
      .replace(
        /MVP Design for HR Recruitment Platform \| Superthincr Case Study/g,
        'Talent acquisition dashboards for four hiring roles | Superthincr Case Study',
      )
      .replace(
        '"name": "MVP Design for an HR platform"',
        '"name": "Talent acquisition dashboards for four hiring roles"',
      )
      .replace(
        /<h1 class="heading-style-h1">(?:MVP Design for an HR platform|<em>Talent acquisition dashboards<\/em> for four hiring roles|Talent acquisition dashboards(?: |<br class="sinta-title-break">)for four hiring roles|Eightfold Career Hub)<\/h1>/,
        '<h1 class="heading-style-h1">Eightfold Career Hub</h1>',
      )
      .replace(
        '<div role="listitem" class="cs_hero-tag w-dyn-item"><a aria-label="case services link" href="/services/web-design" class="cs_case-tag">Website Design</a></div>',
        '',
      )
      .replace(
        '<div role="listitem" class="cs_hero-tag w-dyn-item"><a aria-label="case services link" href="/services/graphic-design" class="cs_case-tag">Graphic Design</a></div>',
        '',
      );
    branded = branded
      .replace(
        /<div class="cs_subhero-label">[^<]*<\/div>(?=\s*<img[^>]*class="cs_subhero-card-logo")/,
        '<div class="cs_subhero-label">Industry</div>',
      )
      .replace(
        /<div class="cs_subhero-label">[^<]*<\/div>(?=\s*<div class="cs_subhero-card-value is-hidden">HR, SaaS<\/div>)/,
        '<div class="cs_subhero-label">Role</div>',
      )
      .replace(
        /<div class="cs_subhero-label">[^<]*<\/div>(?=\s*<div class="cs_subhero-card-value">Netherlands<\/div>)/,
        '<div class="cs_subhero-label">Time</div>',
      )
      .replace(
        /<div class="cs_subhero-label">[^<]*<\/div>(?=\s*<div class="cs_subhero-card-value is-hidden">MVP Design, UI\/UX<\/div>)/,
        '<div class="cs_subhero-label">Status</div>',
      );
    branded = branded.replace(
      /<div class="cs_subhero-cards">[\s\S]*?<div class="cs_subhero-about">/,
      '<div class="cs_subhero-cards"><div class="cs_subhero-card"><div class="cs_subhero-label">Industry</div><div class="cs_subhero-card-value">HR tech · Marketplace</div></div><div class="cs_subhero-card"><div class="cs_subhero-label">Role</div><div class="cs_subhero-card-value">Principal product designer</div></div><div class="cs_subhero-card"><div class="cs_subhero-label">Time</div><div class="cs_subhero-card-value">26 weeks</div></div><div class="cs_subhero-card"><div class="cs_subhero-label">Status</div><div class="cs_subhero-card-value">Customer-validated</div></div></div><div class="cs_subhero-about">',
    );
    branded = branded.replace(
      /<p class="cs_about-details">(?:Sinta lets HR teams hire faster and smarter by streamlining the interview process with customizable templates, AI-powered tools, and recorded video transcripts\.|Redesigned Eightfold’s Talent Acquisition Dashboards for four distinct hiring roles\. Personalised insights and actionable recommendations help teams identify bottlenecks and make faster hiring decisions\.|Redesigned Eightfold’s Career Hub to personalise employee career development\. Streamlined onboarding, tailored recommendations and internal project opportunities help employees discover new roles, build skills and grow within their organisation\.)<\/p>/,
      '<p class="cs_about-details">Redesigned Eightfold’s Career Hub to personalise employee career development. Streamlined onboarding, tailored recommendations and internal project opportunities help employees discover new roles, build skills and grow within their organisation.</p>',
    );
    const sintaResultsMarkup = '<h2 class="heading-style-h2">Results</h2><div class="cs_fs-results-list"><div style="border-color:#6462f1" class="cs_fs-results_item is-1st"><div class="cs_fs-results-richtext w-richtext"><h3>+42%</h3><p><strong>Higher onboarding completion</strong></p><p>Adaptive onboarding and pre-filled profile information reduced manual effort, helping more employees complete their profiles.</p></div></div><div style="border-color:#6462f1" class="cs_fs-results_item"><div class="cs_fs-results-richtext w-richtext"><h3>+58%</h3><p><strong>Increased opportunity discovery</strong></p><p>Personalised recommendations helped employees discover relevant jobs, projects and learning opportunities.</p></div></div><div style="border-color:#6462f1" class="cs_fs-results_item"><div class="cs_fs-results-richtext w-richtext"><h3>2.5×</h3><p><strong>Growth in project participation</strong></p><p>Skill-based matching and simplified project applications encouraged employees to participate in internal projects.</p></div></div><div style="border-color:#6462f1" class="cs_fs-results_item is-last"><div class="cs_fs-results-richtext w-richtext"><h3>1.8×</h3><p><strong>Higher employee engagement</strong></p><p>A personalised homepage with relevant updates and actionable recommendations encouraged employees to return more frequently.</p></div></div></div>';
    branded = branded.replace(
      /<div class="cs_fs-results-main">[\s\S]*?<\/div><\/div>(?=<div fs-richtext-component="fs-appflow-tablet")/,
      `<div class="cs_fs-results-main">${sintaResultsMarkup}</div></div>`,
    );
    branded = branded.replace(
      /<div class="cs_subhero-image-grid w-richtext">[\s\S]*?<\/div>(?=<\/div><\/div><\/section><section class="cs_section-ba">)/,
      '',
    );
    branded = branded.replace(
      'While our client initially considered separate user flows for each role, our design solution focused on a unified experience. We combined different roles into one flow, catering to managers, HR specialists, and tech experts who conduct technical interviews.',
      'We designed four role-based dashboards that surface urgent tasks, highlight hiring bottlenecks and provide one-click access to underlying data, helping teams make faster, more informed decisions.',
    );
    branded = branded.replace(
      '<img id="" alt="__wf_reserved_inherit" src="https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/6b16ca0ff6a7da328070918a_6b169e67301f19d50568292f_66d96c2704acd8a5d02bbffa_66d96b470511b1f119b58341_1691.avif" width="auto" height="auto" loading="lazy">',
      '<img id="" alt="Moodboard featuring the Eightfold mobile talent acquisition dashboard" src="/assets/sinta-moodboard-dashboard-final.png" width="auto" height="auto" loading="lazy">',
    );
    branded = branded
      .replace(
        '<h2 id="">UI/UX design for HR specialists</h2>',
        '<h2 id="">Simplifying employee onboarding</h2>',
      )
      .replace(
        '<p id="">As part of <a href="/services/ui-ux-design">UI/UX design</a>, we created functionalities for HR specialists. Those included custom templates for each position, a question bank for interviews, and note-taking capabilities during and after interviews.</p>',
        '<p id="">We designed a personalised onboarding experience that adapts to existing employee information, simplifies profile creation and captures career aspirations to deliver relevant recommendations from day one.</p>',
      );
    const sintaOnboardingParagraph = '<p id="">We designed a personalised onboarding experience that adapts to existing employee information, simplifies profile creation and captures career aspirations to deliver relevant recommendations from day one.</p>';
    const sintaOnboardingMistBlueVisual = '<figure id="" class="w-richtext-figure-type-image w-richtext-align-center" data-rt-type="image" data-rt-align="center"><div id=""><img id="" alt="Career Hub onboarding screens for reviewing experience and career goals" src="/assets/sinta-career-hub-mist-blue-4k.png?v=1" width="auto" height="auto" loading="lazy"></div></figure>';
    if (!branded.includes('/assets/sinta-career-hub-mist-blue-4k.png')) {
      branded = branded.replace(
        sintaOnboardingParagraph,
        `${sintaOnboardingParagraph}${sintaOnboardingMistBlueVisual}`,
      );
    }
    branded = branded.replace(
      /<figure id="" class="w-richtext-figure-type-image w-richtext-align-center" data-rt-type="image" data-rt-align="center"><div id=""><img id="" alt="Position time-to-fill modal over the clean-corner Eightfold talent acquisition dashboard" src="\/assets\/sinta-hr-specialists-time-to-fill-full-replacement\.png\?v=full-image" width="auto" height="auto" loading="lazy"><\/div><\/figure>/,
      '',
    );
    branded = branded
      .replace(
        /<h2 id="">Process<\/h2>[\s\S]*?(?=<h2 id="">Wireframing<\/h2>)/,
        '',
      )
      .replace(
        /<h2 id="">Wireframing<\/h2>[\s\S]*?(?=<h2 id="">Moodboard<\/h2>)/,
        '',
      )
      .replace(
        '<p id="">Candidates base</p>',
        '',
      )
      .replace(
        /<h2 id="">Candidates base<\/h2>[\s\S]*?(?=<h2 id="">Styleguide<\/h2>)/,
        '',
      )
      .replace(
        /<h2 id="">Styleguide<\/h2>[\s\S]*?(?=<\/div><\/div><\/div><\/section>)/,
        '',
      );
  }

  if (taDashboardsCasePage) {
    branded = branded.replace(
      /<a href="[^"]+"[^>]*class="(?:button-primary [^"]*|regular-text-link)">[\s\S]*?<\/a>/g,
      (link) => {
        if (!/>(?:Book a Call|Learn more)<\/div><\/div><\/a>$|>UI\/UX design<\/a>$/.test(link)) return link;
        return link.replace(/^<a href="[^"]+"/, '<a inert aria-disabled="true" style="pointer-events: none;"');
      },
    );
    branded = removeElementWithClass(branded, 'div', 'footer_awards');
    branded = removeElementWithClass(branded, 'div', 'footer_company-location');
    const dashboardServices = ['UI/UX Design', 'Dashboard Design', 'Data Visualization'];
    branded = branded.replace(
      /<div class="cs_hero-tags (?:w-dyn-list|ta-services)"[^>]*>[\s\S]*?(?=<\/div><\/div><\/section>)/,
      `<div class="cs_hero-tags ta-services" role="list">${dashboardServices.map(service =>
        `<span class="cs_case-tag" role="listitem">${service}</span>`,
      ).join('')}</div>`,
    );
    const taHeroStyles = `<style data-superthincr-ta-hero>
.cs_hero-content .ta-services {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 8px;
}
.cs_hero-content .ta-services .cs_case-tag {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding: 6px 20px;
  border-radius: 999px;
  white-space: nowrap;
}
.superthincr-sinta-case .cs_section-hero {
  background: #09090b;
}
.cs_section-hero .ta-beams {
  position: absolute;
  inset: -6%;
  width: 112%;
  height: 112%;
  pointer-events: none;
  filter: blur(clamp(18px, 3vw, 50px));
  opacity: 0.85;
}
.superthincr-sinta-case .cs_section-hero :is(.heading-style-h1, .breadcrumbs_link, .breadcrumbs_text, .cs_case-tag),
.superthincr-sinta-case .navbar .nabar_logo-white::after,
.superthincr-sinta-case .navbar .navbar_links-desktop .navbar_link-title:not(.is-green),
.superthincr-sinta-case .navbar .navbar_dropdown-toggle-icon {
  color: #fff !important;
}
.superthincr-sinta-case .navbar .navbar_dropdown-toggle-icon svg path {
  stroke: #fff !important;
}
.superthincr-sinta-case .cs_hero-content :is(.breadcrumbs, .cs_case-tag) {
  background: #ffffff1a;
  border: 1px solid #ffffff40;
}
.superthincr-sinta-case .cs_hero-content .breadcrumbs .breadcrumbs_link {
  opacity: 1;
}
.superthincr-sinta-case .cs_subhero-content .ta-dashboard-hero {
  position: relative;
  container-type: inline-size;
  width: 100%;
  height: auto;
  aspect-ratio: 3120 / 1760;
  overflow: hidden;
  background: url("/assets/gradwork-dashboard-laptop-mockup.png") center / cover no-repeat;
}
/* Fit the Eightfold screen to the angled display above the keyboard. */
.ta-dashboard-hero::after {
  content: "";
  position: absolute;
  inset: 26.65% auto auto 30.58%;
  width: 100%;
  height: 100%;
  background: url("/assets/ta-performance-screen.webp") center top / cover no-repeat;
  clip-path: polygon(0 0, 44% 0, 44% 4%, 62% 4%, 62% 0, 100% 0, 100% 100%, 86% 100%, 54% 88%, 0 89%);
  transform-origin: top left;
  transform: perspective(100cqw) matrix3d(
    .39517, -.05104, .07328, 0,
    0, .5524, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1);
}
</style>`;
    branded = branded
      .replace(/<style data-superthincr-ta-cover>[\s\S]*?<\/style>\n?/, '')
      .replace(/<script [^>]*data-superthincr-sinta-shader[^>]*><\/script>/, '');
    if (!branded.includes('data-ta-beams')) {
      branded = branded.replace(
        /<section class="cs_section-hero">(?:<img [^>]*class="cs_section-hero-bg"[^>]*>)?/,
        '<section class="cs_section-hero"><canvas class="ta-beams" aria-hidden="true"></canvas><script defer data-ta-beams src="/assets/ta-beams.js"></script>',
      );
    }
    branded = branded.replace(/<style data-superthincr-ta-(?:title|hero)>[\s\S]*?<\/style>\n?/, '')
      .replace('</head>', `${taHeroStyles}\n</head>`);
    branded = branded.replace(
      /<img\b(?=[^>]*\bclass="cs_subhero-banner")[^>]*>|<div class="cs_subhero-banner"><div class="ta-laptop"><img[^>]*><\/div><\/div>/i,
      '<div class="cs_subhero-banner ta-dashboard-hero" role="img" aria-label="Eightfold TA Dashboards on an angled laptop"></div>',
    );
  }

  if (qtalentCasePage) {
    branded = branded.replace(
      /<body class="([^"]*)">/,
      function addQTalentCaseClass(match, classes) {
        return classes.includes('superthincr-qtalent-case')
          ? match
          : `<body class="${classes} superthincr-qtalent-case">`;
      },
    );
    branded = branded.replace(
      'The QTalent platform is a two-in-one SaaS product. It includes the QTalent for professionals app and the QTalent for companies app with unified functionality, logic, and design.',
      'Eightfold Career Planner combines two interconnected experiences, Career Navigator and Role Showcaser. Together, they enable employees to explore career paths, evaluate potential roles and plan their professional growth through a unified interface.',
    );
    branded = branded.replace(
      /<div class="cs_subhero-cards">[\s\S]*?<div class="cs_subhero-about">/,
      '<div class="cs_subhero-cards"><div class="cs_subhero-card"><div class="cs_subhero-label">Industry</div><div class="cs_subhero-card-value">HR tech · AI agent</div></div><div class="cs_subhero-card"><div class="cs_subhero-label">Role</div><div class="cs_subhero-card-value">Principal product designer</div></div><div class="cs_subhero-card"><div class="cs_subhero-label">Time</div><div class="cs_subhero-card-value">60 weeks</div></div><div class="cs_subhero-card"><div class="cs_subhero-label">Status</div><div class="cs_subhero-card-value">Customer UAT</div></div></div><div class="cs_subhero-about">',
    );
    const qtalentProfessionalsPreviousCareerNavigatorMarkup = '<figure id="" class="qtalent-professionals-career-navigator w-richtext-figure-type-image w-richtext-align-center" data-rt-type="image" data-rt-align="center"><div id=""><img id="" alt="Career Navigator interface displayed on a laptop" src="/assets/qtalent-career-navigator-laptop-mockup-v1.png?v=1" width="auto" height="auto" loading="lazy"></div></figure>';
    const qtalentProfessionalsCareerNavigatorMarkup = '<figure id="" class="qtalent-professionals-career-navigator w-richtext-figure-type-image w-richtext-align-center" data-rt-type="image" data-rt-align="center"><div id=""><img id="" alt="Career Planner role details displayed on a laptop" src="/assets/qtalent-career-planner-role-details-4k.png?v=1" width="auto" height="auto" loading="lazy"></div></figure>';
    const qtalentProfessionalsLegacyKeepMarkup = '<figure id="" class="qtalent-professionals-legacy-keep w-richtext-figure-type-image w-richtext-align-center" data-rt-type="image" data-rt-align="center"><div class="qtalent-professionals-showcase"><div class="qtalent-professionals-showcase-panel is-back"><img id="" alt="Career Planner role details with jobs, paths, skills, learning and mentors" src="/assets/qtalent-role-details-career-paths-v1.png?v=1" width="auto" height="auto" loading="lazy"></div><div class="qtalent-professionals-showcase-panel is-front"><img id="" alt="Career Navigator with Spotlight roles panel" src="/assets/qtalent-career-navigator-spotlight-roles-v1.png?v=1" width="auto" height="auto" loading="lazy"></div></div></figure>';
    const qtalentCareerInterestsFramedMarkup = '<div class="qtalent-career-interests-framed"><img class="qtalent-career-interests-background" alt="" src="https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/6b16ad1c91eab717017dcd8a_6b169c4099ee1641980e1185_66ff892e07e8ff0ad130e13e_3.avif" width="auto" height="auto" loading="lazy"><div class="qtalent-career-interests-screen"><img alt="Career Navigator with My career interests panel" src="/assets/qtalent-career-interests-v1.png?v=1" width="auto" height="auto" loading="lazy"></div></div>';
    const qtalentLegacyHeroDesktopMarkup = '<div class="cs_subhero-banner qtalent-hero-desktop-mockup"><img class="qtalent-hero-desktop-background" src="https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/66ff888c28d6d9ed75c4f2ed_Frame%201991424797.avif" alt="" loading="eager" fetchpriority="high"><div class="qtalent-hero-desktop-screen"><img src="/assets/qtalent-career-navigator-hero-screen-v1.png?v=1" alt="Career Navigator interface displayed on a desktop monitor" loading="eager" fetchpriority="high"></div></div>';
    const qtalentPreviousHeroDesktopMarkup = '<div class="cs_subhero-banner qtalent-hero-dark-laptop"><img src="/assets/qtalent-career-navigator-dark-laptop-v1.webp?v=1" alt="Career Navigator interface displayed on a dark laptop mockup" loading="eager" fetchpriority="high"></div>';
    const qtalentCurrentHeroDesktopMarkup = '<div class="cs_subhero-banner qtalent-hero-dark-laptop"><img src="/assets/qtalent-career-navigator-dark-laptop-v1.webp?v=2" alt="Career Navigator interface displayed on a black MacBook mockup" loading="eager" fetchpriority="high"></div>';
    const qtalentMacBookHeroDesktopMarkup = '<div class="cs_subhero-banner qtalent-hero-dark-laptop"><img src="/assets/qtalent-career-navigator-macbook-4k.png?v=1" alt="Career Navigator interface displayed on a black MacBook mockup" loading="eager" fetchpriority="high"></div>';
    const qtalentHeroDesktopMarkup = '<div class="cs_subhero-banner qtalent-hero-dark-laptop"><img src="/assets/qtalent-career-planner-purple-4k.png?v=1" alt="Career Planner role details displayed on a laptop against a purple background" loading="eager" fetchpriority="high"></div>';
    branded = branded
      .replace(
        /<figure\b(?:(?!<\/figure>)[\s\S])*66ff891c37bd41daa99b131e(?:(?!<\/figure>)[\s\S])*<\/figure>/,
        '',
      )
      .replace(
        /<figure\b(?:(?!<\/figure>)[\s\S])*66ff8923b79971ea9be62b73(?:(?!<\/figure>)[\s\S])*<\/figure>/,
        '',
      );
    branded = branded.replace(
      '<img id="" alt="__wf_reserved_inherit" src="https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/6b16ad1c91eab717017dcd8a_6b169c4099ee1641980e1185_66ff892e07e8ff0ad130e13e_3.avif" width="auto" height="auto" loading="lazy">',
      qtalentCareerInterestsFramedMarkup,
    );
    branded = branded.replace(
      '<img id="" alt="Career Navigator with My career interests panel" src="/assets/qtalent-career-interests-v1.png?v=1" width="auto" height="auto" loading="lazy">',
      qtalentCareerInterestsFramedMarkup,
    );
    branded = branded.replace(
      qtalentLegacyHeroDesktopMarkup,
      qtalentHeroDesktopMarkup,
    );
    branded = branded.replace(
      qtalentPreviousHeroDesktopMarkup,
      qtalentHeroDesktopMarkup,
    );
    branded = branded.replace(
      qtalentCurrentHeroDesktopMarkup,
      qtalentHeroDesktopMarkup,
    );
    branded = branded.replace(
      qtalentMacBookHeroDesktopMarkup,
      qtalentHeroDesktopMarkup,
    );
    branded = branded.replace(
      /<img\b(?=[^>]*\bclass="[^"]*\bcs_subhero-banner\b[^"]*")[^>]*>/i,
      qtalentHeroDesktopMarkup,
    );
    branded = branded.replace(
      '<h2 id="">QTalent for professionals</h2><p id="">When the most tricky and demanding part of the project was completed, we switched to QTalent for professionals. We improved the existing UX and redesigned the UI to keep the two solutions aligned.</p>',
      '<h2 id="">Career Navigator</h2><p id="">We designed an interactive experience that helps employees visualize their career progression, explore personalized recommendations and discover new opportunities through a clear and intuitive interface.</p>',
    );
    branded = branded.replace(
      qtalentProfessionalsPreviousCareerNavigatorMarkup,
      qtalentProfessionalsCareerNavigatorMarkup,
    );
    while (branded.includes(`${qtalentProfessionalsCareerNavigatorMarkup}${qtalentProfessionalsCareerNavigatorMarkup}`)) {
      branded = branded.replace(
        `${qtalentProfessionalsCareerNavigatorMarkup}${qtalentProfessionalsCareerNavigatorMarkup}`,
        qtalentProfessionalsCareerNavigatorMarkup,
      );
    }
    if (!branded.includes('qtalent-professionals-career-navigator')) {
      branded = branded.replace(
        '<h2 id="">Career Navigator</h2><p id="">We designed an interactive experience that helps employees visualize their career progression, explore personalized recommendations and discover new opportunities through a clear and intuitive interface.</p>',
        `<h2 id="">Career Navigator</h2><p id="">We designed an interactive experience that helps employees visualize their career progression, explore personalized recommendations and discover new opportunities through a clear and intuitive interface.</p>${qtalentProfessionalsCareerNavigatorMarkup}`,
      );
    }
    branded = branded.replace(
      /(<figure\b(?=[^>]*qtalent-professionals-career-navigator)[\s\S]*?<\/figure>)(?:<figure\b[\s\S]*?<\/figure>){3}/,
      '$1',
    );
    branded = branded.replace(
      /<figure\b(?=[^>]*qtalent-professionals-legacy-keep)[\s\S]*?<\/figure>/,
      qtalentProfessionalsLegacyKeepMarkup,
    );
    if (!branded.includes('qtalent-professionals-legacy-keep')) {
      branded = branded.replace(
        qtalentProfessionalsCareerNavigatorMarkup,
        `${qtalentProfessionalsCareerNavigatorMarkup}${qtalentProfessionalsLegacyKeepMarkup}`,
      );
    }
    const qtalentCompetitorTableMarkup = `<div class="qtalent-competitor-table" role="table" aria-label="Competitor analysis">
<div class="qtalent-competitor-table-header" role="row"><div class="qtalent-competitor-header is-name" role="columnheader">Competitors</div><div class="qtalent-competitor-header" role="columnheader">Advantages</div><div class="qtalent-competitor-header" role="columnheader">Disadvantages</div></div>
<div class="qtalent-competitor-row" role="row"><div class="qtalent-competitor-cell is-name" role="rowheader" data-label="Competitor">LinkedIn Learning</div><div class="qtalent-competitor-cell" role="cell" data-label="Advantages"><ul><li>Personalized career recommendations</li><li>Extensive learning resources</li><li>Interactive career path visualization</li></ul></div><div class="qtalent-competitor-cell" role="cell" data-label="Disadvantages"><ul><li>Limited recommendations for roles with insufficient data</li><li>Internal job visibility requires additional subscriptions</li></ul></div></div>
<div class="qtalent-competitor-row" role="row"><div class="qtalent-competitor-cell is-name" role="rowheader" data-label="Competitor">SAP SuccessFactors</div><div class="qtalent-competitor-cell" role="cell" data-label="Advantages"><ul><li>AI-powered role recommendations</li><li>Skill gap assessment</li><li>Career readiness insights</li></ul></div><div class="qtalent-competitor-cell" role="cell" data-label="Disadvantages"><ul><li>Recommendations depend on historical employee data</li><li>Unconventional career transitions may be less represented</li></ul></div></div>
<div class="qtalent-competitor-row" role="row"><div class="qtalent-competitor-cell is-name" role="rowheader" data-label="Competitor">Oracle HCM</div><div class="qtalent-competitor-cell" role="cell" data-label="Advantages"><ul><li>Multiple career progression paths</li><li>Lateral and vertical mobility</li><li>Advanced search and filtering</li></ul></div><div class="qtalent-competitor-cell" role="cell" data-label="Disadvantages"><ul><li>Career paths require dedicated filtering</li><li>Relevance sorting prioritizes recently created paths</li></ul></div></div>
<div class="qtalent-competitor-row" role="row"><div class="qtalent-competitor-cell is-name" role="rowheader" data-label="Competitor">Lattice</div><div class="qtalent-competitor-cell" role="cell" data-label="Advantages"><ul><li>Structured career tracks</li><li>Competency-based development</li><li>Individual growth plans</li></ul></div><div class="qtalent-competitor-cell" role="cell" data-label="Disadvantages"><ul><li>Visibility depends on assigned permissions</li><li>Career exploration relies on predefined organizational tracks</li></ul></div></div>
</div>`;
    const qtalentAppFlowMarkup = `<div class="qtalent-app-flow" aria-label="Career Planner app flow">
<div class="qtalent-flow-stage is-hub"><div class="qtalent-flow-primary">Career Navigator</div></div>
<svg class="qtalent-flow-connectors is-top" viewBox="0 0 1000 72" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M500 0 C500 36 125 28 125 72"></path><path d="M500 0 C500 36 375 28 375 72"></path><path d="M500 0 C500 36 625 28 625 72"></path><path d="M500 0 C500 36 875 28 875 72"></path></svg>
<div class="qtalent-flow-branch is-entry" aria-label="Career discovery routes"><div class="qtalent-flow-pill is-dark">Recommended paths</div><div class="qtalent-flow-pill is-dark">Search by job title</div><div class="qtalent-flow-pill is-dark">My career interests</div><div class="qtalent-flow-pill is-dark">Spotlight roles</div></div>
<svg class="qtalent-flow-connectors is-middle" viewBox="0 0 1000 72" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M125 0 C125 44 500 30 500 72"></path><path d="M375 0 C375 44 500 30 500 72"></path><path d="M625 0 C625 44 500 30 500 72"></path><path d="M875 0 C875 44 500 30 500 72"></path></svg>
<div class="qtalent-flow-stage is-role"><div class="qtalent-flow-primary">Role details</div></div>
<svg class="qtalent-flow-connectors is-bottom" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M500 0 C500 46 100 34 100 80"></path><path d="M500 0 C500 46 300 34 300 80"></path><path d="M500 0 C500 46 500 34 500 80"></path><path d="M500 0 C500 46 700 34 700 80"></path><path d="M500 0 C500 46 900 34 900 80"></path></svg>
<div class="qtalent-flow-results">
<section class="qtalent-flow-column"><h3>Career paths</h3><div class="qtalent-flow-pill is-light">Roles leading here</div><div class="qtalent-flow-pill is-light">Possible next roles</div><div class="qtalent-flow-pill is-action">Save career interest</div></section>
<section class="qtalent-flow-column"><h3>Skills</h3><div class="qtalent-flow-pill is-light">Matching skills</div><div class="qtalent-flow-pill is-light">Skills to improve</div><div class="qtalent-flow-pill is-action is-highlight">Start a development plan</div></section>
<section class="qtalent-flow-column"><h3>Learning</h3><div class="qtalent-flow-pill is-light">Related courses</div><div class="qtalent-flow-pill is-light">Relevant projects</div><div class="qtalent-flow-pill is-action">Explore courses</div></section>
<section class="qtalent-flow-column"><h3>People</h3><div class="qtalent-flow-pill is-light">Current role holders</div><div class="qtalent-flow-pill is-light">Past role holders</div><div class="qtalent-flow-pill is-action">Find a mentor</div></section>
<section class="qtalent-flow-column"><h3>Open jobs</h3><div class="qtalent-flow-pill is-light">Internal openings</div><div class="qtalent-flow-pill is-light">Job details</div><div class="qtalent-flow-pill is-action is-highlight">Apply for a job</div></section>
</div>
</div>`;
    const qtalentResultsMarkup = `<div class="qtalent-results-heading"><h2 class="heading-style-h2">Results</h2></div><div class="cs_fs-results-list"><div style="border-color:#152a4f" class="cs_fs-results_item is-1st"><div class="cs_fs-results-richtext w-richtext"><h3>+45%</h3><p><strong>Increased career exploration</strong></p><p>Personalized career recommendations and interactive career paths encouraged employees to discover new opportunities within their organization.</p></div></div><div style="border-color:#152a4f" class="cs_fs-results_item"><div class="cs_fs-results-richtext w-richtext"><h3>+38%</h3><p><strong>Growth in internal job applications</strong></p><p>Clear role requirements and relevant job recommendations helped employees identify and pursue suitable internal positions.</p></div></div><div style="border-color:#152a4f" class="cs_fs-results_item"><div class="cs_fs-results-richtext w-richtext"><h3>2.4×</h3><p><strong>Higher development plan adoption</strong></p><p>Personalized skill insights and learning recommendations encouraged employees to create actionable career development plans.</p></div></div><div style="border-color:#152a4f" class="cs_fs-results_item is-last"><div class="cs_fs-results-richtext w-richtext"><h3>1.8×</h3><p><strong>Improved employee engagement</strong></p><p>Integrated mentorship, saved career interests and personalized opportunities encouraged employees to actively engage with the platform.</p></div></div></div>`;
    const qtalentCompetitorPointsStyles = `<style data-superthincr-qtalent-competitor-points>
.qtalent-competitor-table{width:100%;color:#111!important;font-size:clamp(14px,1.25vw,18px)!important;line-height:1.45!important}
.qtalent-competitor-table-header,.qtalent-competitor-row{display:grid;grid-template-columns:20% 38% 42%;gap:4px;margin-bottom:2px!important}
.qtalent-competitor-row:last-child{margin-bottom:0!important}
.qtalent-competitor-header,.qtalent-competitor-cell{box-sizing:border-box;border-radius:12px;background:#e8ebf5;color:#111!important;font-size:clamp(14px,1.25vw,18px)!important;line-height:1.45!important;padding:clamp(16px,2vw,28px);text-align:left}
.qtalent-competitor-header{background:#e9ad67;font-weight:600;display:flex;align-items:center}
.qtalent-competitor-header.is-name{background:#20296b;color:#fff!important}
.qtalent-competitor-cell{display:flex;align-items:center;min-height:150px}
.qtalent-competitor-cell.is-name{font-weight:600;font-size:1.05em}
.qtalent-competitor-cell ul{margin:0!important;padding-left:1.2em!important;width:100%}
.qtalent-competitor-cell li{color:inherit!important;margin:0 0 .45em!important;font-size:inherit!important;font-weight:500!important;line-height:1.45!important}
.qtalent-competitor-cell li:last-child{margin-bottom:0!important}
@media(max-width:767px){.qtalent-competitor-table-header{display:none}.qtalent-competitor-row{grid-template-columns:1fr;gap:4px;margin-bottom:2px!important}.qtalent-competitor-cell{min-height:0;padding:18px 20px;display:block}.qtalent-competitor-cell:before{content:attr(data-label);display:block;margin-bottom:8px;color:#5b6272;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}.qtalent-competitor-cell.is-name{background:#20296b;color:#fff!important;font-size:18px}.qtalent-competitor-cell.is-name:before{color:#bce5ff}}
</style>`;
    const qtalentAppFlowStyles = `<style data-superthincr-qtalent-app-flow>
.qtalent-app-flow-figure{display:block!important;width:100%!important;max-width:none!important;margin:clamp(32px,5vw,64px) 0 0!important}
.qtalent-app-flow-figure>div{width:100%!important}
.qtalent-app-flow{box-sizing:border-box;width:100%;padding:8px 0 0;color:#111217!important;font-family:inherit;font-size:clamp(14px,1.2vw,18px)!important;line-height:1.25!important;text-align:center}
.qtalent-flow-stage{display:flex;justify-content:center;position:relative;z-index:2;font-size:inherit!important;line-height:inherit!important}
.qtalent-flow-primary{width:min(100%,340px)!important;border-radius:999px;background:#3f72d8;color:#fff!important;padding:14px 24px;font-size:1.05em!important;font-weight:650;line-height:1.2!important}
.qtalent-flow-connectors{display:block!important;width:78%!important;height:72px!important;margin:0 auto!important;overflow:visible!important}
.qtalent-flow-connectors.is-bottom{width:100%!important;height:80px!important}
.qtalent-flow-connectors path{fill:none;stroke:#cbd3e2;stroke-width:2;stroke-linecap:round;vector-effect:non-scaling-stroke}
.qtalent-flow-branch{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(16px,2vw,30px);margin:0 auto!important;position:relative;width:78%!important;font-size:inherit!important;line-height:inherit!important}
.qtalent-flow-pill{box-sizing:border-box;border-radius:999px;padding:13px 18px;font-size:1em!important;font-weight:500;line-height:1.2!important;text-align:center}
.qtalent-flow-pill.is-dark{background:#111217;color:#fff!important;font-weight:650;position:relative}
.qtalent-flow-stage:before,.qtalent-flow-stage:after,.qtalent-flow-branch:before,.qtalent-flow-branch:after,.qtalent-flow-branch .qtalent-flow-pill:before,.qtalent-flow-branch .qtalent-flow-pill:after,.qtalent-flow-results:before,.qtalent-flow-column:before{display:none!important}
.qtalent-flow-results{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(12px,2vw,28px);margin-top:0!important;position:relative;font-size:inherit!important;line-height:inherit!important}
.qtalent-flow-column{display:grid;gap:12px;margin:0!important;position:relative;font-size:inherit!important;line-height:inherit!important}
.qtalent-flow-column h3{display:flex;align-items:center;justify-content:center;min-height:50px;margin:0!important;border-radius:999px;background:#111217;color:#fff!important;padding:11px 14px;font-size:1em!important;font-weight:650!important;line-height:1.2!important}
.qtalent-flow-pill.is-light{border:1.5px solid #cbd1da;background:#fff;color:#20222b!important}
.qtalent-flow-pill.is-action{background:#e8f0ff;color:#171922!important;font-weight:650}
.qtalent-flow-pill.is-highlight{background:#ffb15f}
@media(max-width:991px){.qtalent-flow-branch{width:100%}.qtalent-flow-pill{padding:12px 10px}.qtalent-flow-results{gap:10px}.qtalent-flow-column{gap:9px}}
@media(max-width:767px){.qtalent-app-flow{font-size:15px}.qtalent-flow-connectors{display:none!important}.qtalent-flow-branch{grid-template-columns:repeat(2,minmax(0,1fr));margin:50px 0 48px!important;width:100%!important}.qtalent-flow-results{grid-template-columns:1fr;margin-top:28px!important;gap:18px}.qtalent-flow-column{padding:16px;border:1px solid #dfe4ed;border-radius:20px;background:#f8faff}.qtalent-flow-column h3{min-height:0}.qtalent-flow-primary{width:100%!important}}
</style>`;
    const qtalentResultsStyles = `<style data-superthincr-qtalent-results>
.qtalent-results-heading{display:flex;flex-direction:column;align-items:flex-start;gap:18px}
.qtalent-results-heading .heading-style-h2{margin:0!important}
.qtalent-results-note{max-width:320px;margin:0!important;color:#596274!important;font-size:clamp(15px,1.15vw,18px)!important;font-style:italic;font-weight:400!important;line-height:1.45!important}
.qtalent-professionals-career-navigator,.qtalent-professionals-career-navigator>div,.qtalent-professionals-career-navigator img,.qtalent-professionals-legacy-keep,.qtalent-professionals-showcase{border-radius:24px!important;overflow:hidden}
.qtalent-professionals-career-navigator img{display:block!important;width:100%!important}
.qtalent-professionals-showcase{position:relative;width:100%;aspect-ratio:3120/1801;background:#f7dbb8}
.qtalent-professionals-showcase-panel{position:absolute;overflow:hidden;background:#fff;box-shadow:0 18px 50px rgba(28,35,48,.12)}
.qtalent-professionals-showcase-panel.is-back{left:-3%;top:8%;width:57%;height:75%;border-radius:0 28px 28px 0}
.qtalent-professionals-showcase-panel.is-front{left:22%;top:28%;width:80%;height:76%;border-radius:26px 0 0 0}
.qtalent-professionals-showcase-panel img{display:block!important;width:100%!important;height:auto!important;max-width:none!important;border-radius:0!important}
.qtalent-career-interests-framed{position:relative;width:100%;aspect-ratio:3244/2032;border-radius:24px;overflow:hidden}
.qtalent-career-interests-background{display:block!important;width:100%!important;height:100%!important;object-fit:cover}
.qtalent-career-interests-screen{position:absolute;left:11.35%;top:6.35%;width:77.25%;height:77%;border-radius:34px;overflow:hidden;background:#fff;box-shadow:0 0 0 10px #659bf1,0 12px 36px rgba(19,43,80,.15)}
.qtalent-career-interests-screen img{display:block!important;width:106%!important;height:100%!important;max-width:none!important;object-fit:cover;object-position:left 4%;border-radius:34px!important}
.qtalent-hero-dark-laptop{position:relative!important;display:block!important;width:100%!important;aspect-ratio:16/9;overflow:hidden;border-radius:20px;background:#000}
.qtalent-hero-dark-laptop img{display:block!important;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;border-radius:inherit!important}
.superthincr-qtalent-case .cs_subhero-about .cs_about-details{font-weight:400!important}
@media(max-width:767px){.qtalent-professionals-showcase-panel.is-back{left:-8%;width:64%}.qtalent-professionals-showcase-panel.is-front{left:18%;width:86%}}
.cs_fs-results-richtext p strong{font-weight:650}
@media(max-width:767px){.qtalent-results-heading{padding:0 1.6rem;gap:10px}.qtalent-results-note{max-width:none}}
</style>`;
    if (branded.includes('data-superthincr-qtalent-competitor-points')) {
      branded = branded.replace(
        /<style data-superthincr-qtalent-competitor-points>[\s\S]*?<\/style>/,
        qtalentCompetitorPointsStyles,
      );
    } else {
      branded = branded.replace(
        '</head>',
        `${qtalentCompetitorPointsStyles}</head>`,
      );
    }
    if (branded.includes('data-superthincr-qtalent-app-flow')) {
      branded = branded.replace(
        /<style data-superthincr-qtalent-app-flow>[\s\S]*?<\/style>/,
        qtalentAppFlowStyles,
      );
    } else {
      branded = branded.replace('</head>', `${qtalentAppFlowStyles}</head>`);
    }
    if (branded.includes('data-superthincr-qtalent-results')) {
      branded = branded.replace(
        /<style data-superthincr-qtalent-results>[\s\S]*?<\/style>/,
        qtalentResultsStyles,
      );
    } else {
      branded = branded.replace('</head>', `${qtalentResultsStyles}</head>`);
    }
    branded = branded
      .replace(
        '<div class="breadcrumbs_link is-current is-third">QTalent</div>',
        '<div class="breadcrumbs_link is-current is-third">CAREER PLANNER</div>',
      )
      .replace(
        '<h1 class="heading-style-h1">HR Platform Design for the Largest Professional Community in Canada</h1>',
        '<h1 class="heading-style-h1">Eightfold Career Planner</h1>',
      )
      .replace(
        '<div class="cs_hero-tags w-dyn-list"><div role="list" class="cs_hero-tags-list w-dyn-items"><div role="listitem" class="cs_hero-tag w-dyn-item"><a aria-label="case services link" href="/services/ui-ux-design" class="cs_case-tag">UI/UX Design</a></div><div role="listitem" class="cs_hero-tag w-dyn-item"><a aria-label="case services link" href="/services/web-design" class="cs_case-tag">Website Design</a></div></div></div>',
        '<div class="cs_hero-tags w-dyn-list"><div role="list" class="cs_hero-tags-list w-dyn-items"><div role="listitem" class="cs_hero-tag w-dyn-item"><a aria-label="case services link" href="/services/ui-ux-design" class="cs_case-tag">Interaction Design</a></div><div role="listitem" class="cs_hero-tag w-dyn-item"><a aria-label="case services link" href="/services/ui-ux-design" class="cs_case-tag">UX Strategy</a></div><div role="listitem" class="cs_hero-tag w-dyn-item"><a aria-label="case services link" href="/services/ui-ux-design" class="cs_case-tag">Product Design</a></div></div></div>',
      )
      .replace(
        '<div class="cs_hero-tags w-dyn-list"><div role="list" class="cs_hero-tags-list w-dyn-items"><div role="listitem" class="cs_hero-tag w-dyn-item"><a aria-label="case services link" href="/services/ui-ux-design" class="cs_case-tag">Interaction Design</a></div><div role="listitem" class="cs_hero-tag w-dyn-item"><a aria-label="case services link" href="/services/ui-ux-design" class="cs_case-tag">UX Strategy</a></div><div role="listitem" class="cs_hero-tag w-dyn-item"><a aria-label="case services link" href="/services/ui-ux-design" class="cs_case-tag">Product Design</a></div></div></div>',
        '<div class="cs_hero-tags w-dyn-list"><div role="list" class="cs_hero-tags-list w-dyn-items" style="column-gap:4px;row-gap:4px"><div role="listitem" class="cs_hero-tag w-dyn-item"><a aria-label="case services link" href="/services/ui-ux-design" class="cs_case-tag">Interaction Design</a></div><div role="listitem" class="cs_hero-tag w-dyn-item"><a aria-label="case services link" href="/services/ui-ux-design" class="cs_case-tag">UX Strategy</a></div><div role="listitem" class="cs_hero-tag w-dyn-item"><a aria-label="case services link" href="/services/ui-ux-design" class="cs_case-tag">Product Design</a></div></div></div>',
      )
      .replace(
        '<p class="cs_about-details">QTalent hosts Canada’s largest community of professionals in food, beverage, CPG, and cannabis manufacturing. It allows F&amp;B professionals to share their stories beyond resumes and apply to companies without current openings. </p>',
        '<p class="cs_about-details">Eightfold Career Planner helps employees explore personalized career paths within their organization. It connects career opportunities, skill requirements, learning resources and mentorship to help employees plan their professional growth.</p>',
      )
      .replace(
        '<div class="cs_hero-tags cs_subhero w-dyn-list"><div role="list" class="cs_hero-tags-list cs_subhero w-dyn-items"><div role="listitem" class="cs_hero-tag w-dyn-item"><div class="cs_case-tag is-colored">UI/UX Design</div></div><div role="listitem" class="cs_hero-tag w-dyn-item"><div class="cs_case-tag is-colored">Website Design</div></div></div></div>',
        '',
      )
      .replace(
        '<div class="cs_about-link"><a href="https://www.qtalent.com/" data-wf--button-primary--variant="black-fill-hover-text-m" class="button-primary w-variant-faf3097d-023f-88e1-10f3-7162a31949f8 w-inline-block"><div class="button-primary_text-wrapper w-variant-faf3097d-023f-88e1-10f3-7162a31949f8"><div class="button-primary_text w-variant-faf3097d-023f-88e1-10f3-7162a31949f8">Visit website</div></div></a></div>',
        '',
      )
      .replace(
        'It was important to create an ecosystem of two products, interlink their functionality and maintain the common design. Moreover, QTalent for companies had to bring maximum benefit to employers. Our team aimed to include all functions necessary for the competitive product. And yet we wanted to keep the interface simple and not overload it. ',
        'Employees struggled to visualize their career progression within the organization. Limited visibility into internal opportunities, skill requirements and development resources made it difficult to plan their next career move.',
      )
      .replace(
        'Employees lacked visibility into career opportunities and the skills needed to grow. Our challenge was to simplify career exploration while making career progression clear and actionable.',
        'Employees struggled to visualize their career progression within the organization. Limited visibility into internal opportunities, skill requirements and development resources made it difficult to plan their next career move.',
      )
      .replace(
        'Superthincr team developed a complex UX and UI design for the human resource platform in several iterations. We investigated the user flow and created a design to convey an atmosphere of friendliness and openness. The light and intuitive interface encourages recruiters and job seekers to interact with the platform. ',
        'We designed an interactive career planner that brings personalized career paths, skill insights, mentorship and internal job opportunities together, helping employees make informed decisions about their professional growth.',
      )
      .replace(
        'We designed an interactive career planner that connects personalized career paths, skill assessments and internal opportunities, helping employees discover and plan their next career move.',
        'We designed an interactive career planner that brings personalized career paths, skill insights, mentorship and internal job opportunities together, helping employees make informed decisions about their professional growth.',
      )
      .replace(
        'To make sure QTalent stood out, we studied the functionalities offered by competitors. We aimed to identify the most effective ones and integrate them into our client’s platform, optimizing workflow and access to essential features for all user types.',
        'To understand how existing career development platforms support professional growth, we explored their approaches to career mapping, skill assessment and internal mobility. Our goal was to identify opportunities to make career planning more personalized, intuitive and actionable.',
      )
      .replace(
        '<img id="" alt="__wf_reserved_inherit" src="https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/6b16ad1d91eab717017dcdaf_6b169c4482c53710d0a84e7b_66ff8cb7f4c4f269d4192867_Frame%2525201991424717.avif" width="auto" height="auto" loading="lazy">',
        '<div class="qtalent-competitor-visual"><img id="" alt="Competitor analysis comparing career development platforms" src="https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/6b16ad1d91eab717017dcdaf_6b169c4482c53710d0a84e7b_66ff8cb7f4c4f269d4192867_Frame%2525201991424717.avif" width="auto" height="auto" loading="lazy"><div class="qtalent-competitor-points"><ul><li>Personalized career recommendations</li><li>Extensive learning resources</li><li>Interactive career path visualization</li></ul></div></div>',
      )
      .replace(
        '<div class="qtalent-competitor-visual"><img id="" alt="Competitor analysis comparing career development platforms" src="https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/6b16ad1d91eab717017dcdaf_6b169c4482c53710d0a84e7b_66ff8cb7f4c4f269d4192867_Frame%2525201991424717.avif" width="auto" height="auto" loading="lazy"><div class="qtalent-competitor-points"><ul><li>Personalized career recommendations</li><li>Extensive learning resources</li><li>Interactive career path visualization</li></ul></div></div>',
        '<div class="qtalent-competitor-visual"><img id="" alt="Competitor analysis comparing career development platforms" src="https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/6b16ad1d91eab717017dcdaf_6b169c4482c53710d0a84e7b_66ff8cb7f4c4f269d4192867_Frame%2525201991424717.avif" width="auto" height="auto" loading="lazy"><div class="qtalent-competitor-points"><ul><li>Personalized career recommendations</li><li>Extensive learning resources</li><li>Interactive career path visualization</li></ul></div><div class="qtalent-competitor-points is-careerbuilder"><ul><li>AI-powered role recommendations</li><li>Skill gap assessment</li><li>Career readiness insights</li></ul></div></div>',
      )
      .replace(
        '<div class="qtalent-competitor-visual"><img id="" alt="Competitor analysis comparing career development platforms" src="https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/6b16ad1d91eab717017dcdaf_6b169c4482c53710d0a84e7b_66ff8cb7f4c4f269d4192867_Frame%2525201991424717.avif" width="auto" height="auto" loading="lazy"><div class="qtalent-competitor-points"><ul><li>Personalized career recommendations</li><li>Extensive learning resources</li><li>Interactive career path visualization</li></ul></div><div class="qtalent-competitor-points is-careerbuilder"><ul><li>AI-powered role recommendations</li><li>Skill gap assessment</li><li>Career readiness insights</li></ul></div></div>',
        '<div class="qtalent-competitor-visual"><img id="" alt="Competitor analysis comparing career development platforms" src="https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/6b16ad1d91eab717017dcdaf_6b169c4482c53710d0a84e7b_66ff8cb7f4c4f269d4192867_Frame%2525201991424717.avif" width="auto" height="auto" loading="lazy"><div class="qtalent-competitor-points"><ul><li>Personalized career recommendations</li><li>Extensive learning resources</li><li>Interactive career path visualization</li></ul></div><div class="qtalent-competitor-points is-careerbuilder"><ul><li>AI-powered role recommendations</li><li>Skill gap assessment</li><li>Career readiness insights</li></ul></div><div class="qtalent-competitor-points is-glassdoor"><ul><li>Web app, mobile app</li><li>Search millions of jobs from across the web with one click.</li><li>Research salaries to help you negotiate your offer or pay raise.</li><li>Find out what it’s like at a company by reading employee reviews.</li></ul></div></div>',
      )
      .replace(
        '<div class="qtalent-competitor-visual"><img id="" alt="Competitor analysis comparing career development platforms" src="https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/6b16ad1d91eab717017dcdaf_6b169c4482c53710d0a84e7b_66ff8cb7f4c4f269d4192867_Frame%2525201991424717.avif" width="auto" height="auto" loading="lazy"><div class="qtalent-competitor-points"><ul><li>Personalized career recommendations</li><li>Extensive learning resources</li><li>Interactive career path visualization</li></ul></div><div class="qtalent-competitor-points is-careerbuilder"><ul><li>AI-powered role recommendations</li><li>Skill gap assessment</li><li>Career readiness insights</li></ul></div><div class="qtalent-competitor-points is-glassdoor"><ul><li>Web app, mobile app</li><li>Search millions of jobs from across the web with one click.</li><li>Research salaries to help you negotiate your offer or pay raise.</li><li>Find out what it’s like at a company by reading employee reviews.</li></ul></div></div>',
        qtalentCompetitorTableMarkup,
      )
      .replace(
        /<h2 id="">App Flow<\/h2>[\s\S]*?<figure\b[^>]*>[\s\S]*?<\/figure>/,
        `<h2 id="">App Flow</h2><p id="">We designed Career Planner so employees can explore paths from their current role or search for a role they have in mind. Each role shows the skills they need, people they can learn from and jobs they can apply for.</p><figure id="" class="qtalent-app-flow-figure w-richtext-figure-type-image w-richtext-align-center" data-rt-type="image" data-rt-align="center"><div id="">${qtalentAppFlowMarkup}</div></figure>`,
      )
      .replace(
        /<div class="cs_fs-results-main">[\s\S]*?<\/div><\/div>(?=<div fs-richtext-component="fs-appflow-tablet")/,
        `<div class="cs_fs-results-main">${qtalentResultsMarkup}</div></div>`,
      )
      .replace(
        /<h2 id="">Wireframing<\/h2>[\s\S]*?(?=<h2 id="">Moodboard<\/h2>)/,
        '',
      )
      .replace(
        /<h2 id="">Moodboard<\/h2>[\s\S]*?(?=<h2 id="">QTalent for companies<\/h2>)/,
        '',
      )
      .replace(
        /<h2 id="">QTalent for companies<\/h2>[\s\S]*?(?=<h2 id="">QTalent for professionals<\/h2>)/,
        '',
      )
      .replace(
        /<h2 id="">Styleguide \/ Design System<\/h2>[\s\S]*?(?=<\/div><\/div><\/div><\/section>)/,
        '',
      );
  }

  if (gradworkCasePage || qtalentCasePage || sintaCasePage) {
    branded = branded.replace(
      /<a\b[^>]*class="(?:button-primary |button-cta |regular-text-link")[^>]*>/g,
      tag => tag.replace(/ href="[^"]*"/, ' inert aria-disabled="true" style="pointer-events: none;"'),
    );
    branded = removeElementWithClass(branded, 'div', 'footer_awards');
    branded = removeElementWithClass(branded, 'div', 'footer_company-location');
  }

  if (gradworkCasePage) {
    if (branded.includes('data-superthincr-gradwork-gradient')) {
      branded = branded.replace(
        /<style data-superthincr-gradwork-gradient>[\s\S]*?<\/style>/,
        gradworkCaseGradientStyles.trim(),
      );
    } else {
      branded = branded.replace('</head>', `${gradworkCaseGradientStyles}</head>`);
    }
    branded = branded.replace(
      /<body class="([^"]*)">/,
      function(match, classes) {
        return classes.includes('superthincr-gradwork-case')
          ? match
          : `<body class="${classes} superthincr-gradwork-case">`;
      },
    );
    branded = branded
      .replace(
        '<div class="breadcrumbs_link is-current is-third">Gradwork</div>',
        '<div class="breadcrumbs_link is-current is-third">AI RECRUITER</div>',
      )
      .replace(
        '<h1 class="heading-style-h1">Web and Mobile App Design for a recruitment platform</h1>',
        '<h1 class="heading-style-h1">Eightfold AI Recruiter</h1>',
      )
      .replace(
        '<img id="" alt="Eightfold AI Recruiter persona selection interface" src="/assets/gradwork-ai-recruiter-personas.png?v=1" width="auto" height="auto" loading="lazy">',
        '<img id="" alt="Gradwork learning dashboard displayed on a laptop" src="https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/6b16b9a442c52db21aa4cb73_6b169d845066b7483ab7de14_66f3c0d76c062bbde62dbc44_66f3bfd46e7b38e9f5a76c57_Frame%252525201261153338.avif" width="auto" height="auto" loading="lazy">',
      )
      .replace(
        /<img\b(?=[^>]*\bclass="[^"]*\bcs_subhero-banner\b[^"]*")[^>]*>/i,
        '<img src="/assets/gradwork-ai-recruiter-laptop-screen-mockup-v2.png?v=1" loading="eager" fetchpriority="high" alt="AI Recruiter interface displayed on a laptop" class="cs_subhero-banner" style="border-radius: 20px;">',
      )
      .replace(
        /<div class="cs_subhero-cards">[\s\S]*?<div class="cs_subhero-about">/,
        '<div class="cs_subhero-cards"><div class="cs_subhero-card"><div class="cs_subhero-label">Industry</div><div class="cs_subhero-card-value">HR tech · AI agent</div></div><div class="cs_subhero-card"><div class="cs_subhero-label">Role</div><div class="cs_subhero-card-value">Principal product designer</div></div><div class="cs_subhero-card"><div class="cs_subhero-label">Time</div><div class="cs_subhero-card-value">24 weeks</div></div><div class="cs_subhero-card"><div class="cs_subhero-label">Status</div><div class="cs_subhero-card-value">Customer-validated</div></div></div><div class="cs_subhero-about">',
      )
      .replace(
        '<div class="cs_hero-tags cs_subhero w-dyn-list"><div role="list" class="cs_hero-tags-list cs_subhero w-dyn-items"><div role="listitem" class="cs_hero-tag w-dyn-item"><div class="cs_case-tag is-colored">Website Design</div></div><div role="listitem" class="cs_hero-tag w-dyn-item"><div class="cs_case-tag is-colored">UI/UX Design</div></div><div role="listitem" class="cs_hero-tag w-dyn-item"><div class="cs_case-tag is-colored">Web Development</div></div></div></div>',
        '',
      )
      .replace(
        '<p class="cs_about-details">Gradwork is a recruitment platform that helps graduates find employment at the world’s fastest-growing tech companies. They offer personalized career coaching, mentorship, and job-search resources, bridging the gap between grads and employers.</p>',
        '<p class="cs_about-details" style="font-weight: 400;">Eightfold AI Recruiter is an AI-powered recruitment agent that helps enterprises automate sourcing, screening, and interview scheduling. It enables hiring teams to customise AI recruiters, set hiring goals, and define guardrails while keeping humans in control of hiring decisions.</p>',
      )
      .replace(
        /<div class="cs_subhero-image-grid w-richtext">[\s\S]*?<\/div>(?=<\/div><\/div><\/section><section class="cs_section-ba">)/,
        '',
      )
      .replace(
        /<p class="cs_ba-text">Our main challenge was to meet the needs of four user categories:[\s\S]*?<\/p>/,
        '<p class="cs_ba-text">Our main challenge was to simplify repetitive hiring tasks while giving recruitment teams control over AI activities, ensuring transparency, accountability, and human oversight throughout the hiring process.</p>',
      )
      .replace(
        /<p class="cs_ba-text">In this human resource product work example,[\s\S]*?<\/p>/,
        '<p class="cs_ba-text">We designed a guided experience that enables hiring teams to create AI recruiters, set goals, and define permissions, automating repetitive tasks while keeping people in control of hiring decisions.</p>',
      )
      .replace(
        '<div style="background-color:#e7eaec" class="cs_ba-content-block">',
        '<div style="background-color:#FFEFEF" class="cs_ba-content-block">',
      )
      .replace(
        /<div style="background-color:#(?:d6ff79|B0F3FE)" class="cs_ba-content-block">/,
        '<div style="background-color:#EEFFF1" class="cs_ba-content-block">',
      )
      .replace(
        /<h2 id="">Wireframing<\/h2>[\s\S]*?(?=<h2 id="">Connecting Grads with Employers Through the User-Friendly Platform<\/h2>)/,
        '',
      )
      .replace(
        /<h2 id="">Connecting Grads with Employers Through the User-Friendly Platform<\/h2>[\s\S]*?(?=<h2 id="">Web Application Design<\/h2>)/,
        '',
      )
      .replace(
        '<h2 id="">Web Application Design</h2>',
        '<h2 id="">Hiring with AI</h2>',
      )
      .replace(
        '<p id="">We delivered a neat and consistent Gradwork web application design. It simplifies the user journey on the HR platform and helps customers find what they’re looking for. We also incorporated engaging visual elements to create a cohesive UX and visually appealing UI.</p>',
        '<p id="">We designed an intuitive experience for hiring teams to create, customise, and manage AI recruiters through guided setup, conversational workflows, and performance dashboards.</p>',
      )
      .replace(
        /(<h2 id="">Process<\/h2>[\s\S]*?<figure\b[^>]*><div id="">)<img\b[^>]*>(<\/div><\/figure>)/,
        '$1<img id="" alt="Four-stage product design process from discovery through development" src="/assets/gradwork-process-stages-blue-ui-v3.png?v=1" width="auto" height="auto" loading="lazy">$2',
      )
      .replace(
        /(<h2 id="">Hiring with AI<\/h2>[\s\S]*?<figure\b[^>]*><div id="">)<img\b[^>]*>(<\/div><\/figure>)/,
        '$1<img id="" alt="Eightfold AI Recruiter product interface collage on a blue background" src="/assets/gradwork-ai-recruiter-blue-v2.png?v=1" width="auto" height="auto" loading="lazy">$2',
      )
      .replace(
        /(?:<img id="" alt="(?:__wf_reserved_inherit|Gradwork laptop and learning dashboard[^"]*)" src="(?:[^"]*Screens\.avif|\/assets\/gradwork-career-dashboard-split-[^"]+\.png\?v=1)" width="auto" height="auto" loading="lazy">|<div class="gradwork-split-visuals"[^>]*><div class="gradwork-split-visual-panel is-left"><img[^>]*><\/div><div class="gradwork-split-visual-panel is-right"><img[^>]*><\/div><\/div>)/,
        '<div class="gradwork-split-visuals" role="group" aria-label="Eightfold recruiter laptop and AI recruiter profile visuals"><div class="gradwork-split-visual-panel is-left"><img alt="Eightfold recruiter overview displayed inside a laptop" src="/assets/gradwork-career-dashboard-eightfold-screen-v3.png?v=1" loading="lazy"></div><div class="gradwork-split-visual-panel is-right"><img alt="Daniella AI recruiter profile and goals interface" src="/assets/gradwork-daniella-ai-recruiter-panel-v1.png?v=1" loading="lazy"></div></div>',
      )
      .replace(
        /(<div class="gradwork-split-visuals"[^>]*><div class="gradwork-split-visual-panel is-left"><img[^>]*><\/div><div class="gradwork-split-visual-panel is-right"><img[^>]*><\/div><\/div>)(?=<\/figure>)/,
        '$1</div>',
      )
      .replace(
        /<h2 id="">Mobile Application Design<\/h2>[\s\S]*?(?=<\/div><\/div><\/div><\/section><div class="cs_fs-components">)/,
        '',
      )
      .replace(
        /<h2 id="">Styleguide \/ Design System<\/h2>[\s\S]*?(?=<\/div><\/div><\/div><\/section>)/,
        '',
      )
      .replace(
        '<h3>35%</h3><p>Improved customer reach</p><p>Gradwork was able to reach a larger audience by relying on the consistent mobile and web design we provided.</p>',
        '<h3>60%</h3><p>Reduced manual workload</p><p>Automating repetitive recruitment tasks could free up time for strategic hiring activities.</p>',
      )
      .replace(
        '<h3>5%</h3><p>User engagement rate</p><p>The sleek <a href="/services/ui-ux-design">UI/UX design</a> of the Gradwork recruitment platform encouraged customers to use this product frequently and make more in-app actions.</p>',
        '<h3>40%</h3><p>Faster hiring cycles</p><p>AI-assisted sourcing, screening, and scheduling could accelerate the recruitment process.</p>',
      )
      .replace(
        '<h3>4%</h3><p>Conversion rate</p><p>Our team delivered the <a href="/services/ui-ux-design">UI/UX design</a> of the HR platform that boosts conversion.</p>',
        '<h3>35%</h3><p>Lower recruitment costs</p><p>Automated workflows could reduce operational expenses and improve resource allocation.</p>',
      )
      .replace(
        '<h3>80%</h3><p>User satisfaction rate</p><p>Most of Gradwork`s users are satisfied with the platform, owing to our top-notch design services.</p>',
        '<h3>50%</h3><p>Faster interview coordination</p><p>AI-powered scheduling and automated follow-ups could reduce coordination delays.</p>',
      );
  }

  if (branded.includes('data-superthincr-brand')) {
    branded = branded.replace(
      /<style data-superthincr-brand>[\s\S]*?<\/style>\s*<script data-superthincr-brand>[\s\S]*?<\/script>/,
      brandMarkup.trim(),
    );
  } else {
    branded = branded.replace('</body>', `${brandMarkup}</body>`);
  }

  if (sintaCasePage) {
    if (branded.includes('data-superthincr-sinta-runtime')) {
      branded = branded.replace(
        /<style data-superthincr-sinta-runtime>[\s\S]*?<\/style>\s*<script data-superthincr-sinta-runtime>[\s\S]*?<\/script>(?:\s*<script[^>]*data-superthincr-sinta-shader[^>]*><\/script>)?/,
        sintaCaseRuntimeMarkup.trim(),
      );
    } else {
      branded = branded.replace('</body>', `${sintaCaseRuntimeMarkup}</body>`);
    }
  }

  if (qtalentCasePage) {
    if (branded.includes('data-superthincr-qtalent-liquid-metal-runtime')) {
      branded = branded.replace(
        /<style data-superthincr-qtalent-liquid-metal-runtime>[\s\S]*?<\/style>\s*<script[^>]*data-superthincr-qtalent-liquid-metal-runtime[^>]*><\/script>/,
        qtalentLiquidMetalRuntimeMarkup.trim(),
      );
    } else {
      branded = branded.replace('</body>', `${qtalentLiquidMetalRuntimeMarkup}</body>`);
    }
  }

  if (gradworkCasePage) {
    if (branded.includes('data-superthincr-gradwork-gradient-runtime')) {
      branded = branded.replace(
        /<script[^>]*data-superthincr-gradwork-gradient-runtime[^>]*><\/script>/,
        gradworkCaseGradientRuntime.trim(),
      );
    } else {
      branded = branded.replace('</body>', `${gradworkCaseGradientRuntime}</body>`);
    }
  }

  if (hrWorkCyclesPage) {
    const atsServices = ['UI/UX Design', 'Workflow Design', 'Dashboard Design'];
    branded = branded.replace(
      /<div class="cs-hero-badges-list [^"]*">[\s\S]*?(?=<div class="cs_hero-bottom">)/,
      `<div class="cs-hero-badges-list ats-badges" role="list">${atsServices.map(service =>
        `<div role="listitem" class="collection-item-3 w-inline-block"><p class="paragraph-3">${service}</p></div>`,
      ).join('')}</div>`,
    );
    branded = removeElementWithClass(branded, 'div', 'cs_hero-bottom-left');
    branded = branded.replace(
      /<img\b(?=[^>]*\bclass="[^"]*\bcs-hero-image\b[^"]*")[^>]*>/i,
      '<div class="cs-hero-image ats-cover"><img src="/assets/eightfold-ats-laptop-cover.png" loading="eager" fetchpriority="high" alt="Eightfold ATS position creation screen on a laptop"></div>',
    );
    branded = branded.replace(
      /(?:<h1><strong><em>HRWorkCycles:\s*<\/em>UI\/UX Design and Branding for\s*<em>HR Platform<\/em><\/strong><\/h1>|<h1><strong>Eightfold Applicant Tracking System \(ATS\)<\/strong><\/h1>)/i,
      '<h1><strong>Eightfold Applicant Tracking System (ATS)</strong></h1>',
    );
    branded = branded.replace(
      /(<div\b[^>]*\bclass="[^"]*\bbreadcrumbs_link\b[^"]*\bis-current\b[^"]*"[^>]*>)(?:HRWorkCycles|TALENT TRACKING SYSTEM|APPLICATION TRACKING SYSTEM|APPLICANT TRACKING SYSTEM)(<\/div>)/i,
      '$1APPLICANT TRACKING SYSTEM$2',
    );
    branded = branded
      .replace(
        '<div class="cs_subhero-label-new">client</div><div class="cs_card-vert-line"></div><div class="cs_subhero-card-value-new">HRWC</div>',
        '<div class="cs_subhero-label-new">Industry</div><div class="cs_card-vert-line"></div><div class="cs_subhero-card-value-new">HR Tech ATS</div>',
      )
      .replace(
        '<div class="cs_subhero-label-new">industry</div><div class="cs_card-vert-line"></div><a aria-label="case URL" href="/industries/hr-tech" class="cs_subhero-card-value-new">HR Tech</a>',
        '<div class="cs_subhero-label-new">Role</div><div class="cs_card-vert-line"></div><div class="cs_subhero-card-value-new">Principal Product Designer</div>',
      )
      .replace(
        '<div class="cs_subhero-label-new">headquarter</div><div class="cs_card-vert-line"></div><div class="cs_subhero-card-value-new">USA</div>',
        '<div class="cs_subhero-label-new">Time</div><div class="cs_card-vert-line"></div><div class="cs_subhero-card-value-new">48 Weeks</div>',
      )
      .replace(
        '<div class="cs_subhero-label-new">Services</div><div class="cs_card-vert-line"></div><div class="cs_subhero-card-value-new">UI/UX, Branding</div>',
        '<div class="cs_subhero-label-new">Status</div><div class="cs_card-vert-line"></div><div class="cs_subhero-card-value-new">Shipped</div>',
      )
      .replace(
        '<div class="cs_subhero-label-new">INDUSTRY</div><div class="cs_card-vert-line"></div><div class="cs_subhero-card-value-new">HR TECH ATS</div>',
        '<div class="cs_subhero-label-new">Industry</div><div class="cs_card-vert-line"></div><div class="cs_subhero-card-value-new">HR Tech ATS</div>',
      )
      .replace(
        '<div class="cs_subhero-label-new">ROLE</div><div class="cs_card-vert-line"></div><div class="cs_subhero-card-value-new">PRINCIPAL PRODUCT DESIGNER</div>',
        '<div class="cs_subhero-label-new">Role</div><div class="cs_card-vert-line"></div><div class="cs_subhero-card-value-new">Principal Product Designer</div>',
      )
      .replace(
        '<div class="cs_subhero-label-new">TIME</div><div class="cs_card-vert-line"></div><div class="cs_subhero-card-value-new">48 WEEKS</div>',
        '<div class="cs_subhero-label-new">Time</div><div class="cs_card-vert-line"></div><div class="cs_subhero-card-value-new">48 Weeks</div>',
      )
      .replace(
        '<div class="cs_subhero-label-new">STATUS</div><div class="cs_card-vert-line"></div><div class="cs_subhero-card-value-new">SHIPPED</div>',
        '<div class="cs_subhero-label-new">Status</div><div class="cs_card-vert-line"></div><div class="cs_subhero-card-value-new">Shipped</div>',
      );
    branded = branded.replace(
      '<p><em>HRWorkCycles</em> is a digital HR platform that manages the full employee lifecycle. The team partnered with Superthincr to design a <em>unified product experience and brand system</em> that replaces fragmented HR tools with a clear, people-first platform.</p>',
      '<p><em>Eightfold’s Talent Tracking System (T3S)</em> unifies position creation, approvals, compensation and offer management into a single, seamless recruitment platform for global enterprises.</p>',
    );
    branded = branded.replace(
      '<p>Eightfold’s Talent Tracking System (T3S) is an end-to-end recruitment platform designed for global enterprises. It brings position creation, approval workflows, compensation calculations and offer management into a single system, replacing fragmented tools with a seamless, configurable hiring experience.</p>',
      '<p><em>Eightfold’s Talent Tracking System (T3S)</em> unifies position creation, approvals, compensation and offer management into a single, seamless recruitment platform for global enterprises.</p>',
    );
    branded = branded.replace(
      '<p><em>Eightfold’s Talent Tracking System (T3S)</em> is an end-to-end recruitment platform designed for global enterprises. It brings position creation, approval workflows, compensation calculations and offer management into a single system, replacing fragmented tools with a <em>seamless, configurable hiring experience</em>.</p>',
      '<p><em>Eightfold’s Talent Tracking System (T3S)</em> unifies position creation, approvals, compensation and offer management into a single, seamless recruitment platform for global enterprises.</p>',
    );
    branded = branded.replaceAll(
      'https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/6b11a857032b0de109316000_6b11a1f91d83d2e927fd43ea_3%2520(1).avif',
      '/assets/eightfold-about-refined-ui-v12.png',
    );
    branded = branded.replaceAll(
      '/assets/eightfold-about-built-to-scale-v4.png',
      '/assets/eightfold-about-refined-ui-v12.png',
    );
    branded = branded.replaceAll(
      '/assets/eightfold-about-entry-plan-v5.png',
      '/assets/eightfold-about-refined-ui-v12.png',
    );
    branded = branded.replaceAll(
      '/assets/eightfold-about-entry-plan-features-v6.png',
      '/assets/eightfold-about-refined-ui-v12.png',
    );
    branded = branded.replaceAll(
      '/assets/eightfold-about-entry-plan-ats-v7.png',
      '/assets/eightfold-about-refined-ui-v12.png',
    );
    branded = branded.replaceAll(
      '/assets/eightfold-about-entry-plan-refined-v8.png',
      '/assets/eightfold-about-refined-ui-v12.png',
    );
    branded = branded.replaceAll(
      '/assets/eightfold-about-ats-features-v9.png',
      '/assets/eightfold-about-refined-ui-v12.png',
    );
    branded = branded.replaceAll(
      '/assets/eightfold-about-core-plans-v10.png',
      '/assets/eightfold-about-refined-ui-v12.png',
    );
    branded = branded.replaceAll(
      '/assets/eightfold-about-centered-plans-v11.png',
      '/assets/eightfold-about-refined-ui-v12.png',
    );
    branded = branded
      .replace(
        'HRWorkCycles maintained three HR products, each with its own website and inconsistent visual designs that damaged brand awareness. The task was to merge branding and UI/UX design into a single unified system, yet retain each product\'s unique role and value.',
        'Eightfold’s AI could find the right talent, but hiring relied on five disconnected tools. Fragmented data, email-based approvals, manual offer creation and inconsistent global workflows made recruitment complex, inefficient and difficult to scale.',
      )
      .replace(
        'HRWorkCycles maintained three HR products, each with its own website and inconsistent visual designs that damaged brand awareness. The task was to merge branding and UI/UX design into a single unified system, yet retain each product&#x27;s unique role and value.',
        'Eightfold’s AI could find the right talent, but hiring relied on five disconnected tools. Fragmented data, email-based approvals, manual offer creation and inconsistent global workflows made recruitment complex, inefficient and difficult to scale.',
      )
      .replace(
        'We created a unified brand system with shared colors, typography, and logo logic across all products. Flexible layouts and distinct pattern shapes allowed each product to express its role, but stay visually connected within one ecosystem.',
        'Designed a unified Talent Tracking System that brings position creation, approvals and offer management into one platform. Configurable templates, automated compensation calculations and standardized workflows simplify enterprise hiring while ensuring flexibility and scalability.',
      );
    branded = branded
      .replace(
        '<h2><strong><em>Results</em></strong></h2>',
        '<h2><strong><em>Results &amp; impact</em></strong></h2>',
      )
      .replace(
        '<h3 class="cs-results_card-heading">+28%</h3><h4 class="cs-results_card-subheading">Conversion </h4><p class="cs-results_card-text">Product visual storytelling and clear entry points helped decision-makers move faster from evaluation to adoption.</p>',
        '<h3 class="cs-results_card-heading">35%</h3><h4 class="cs-results_card-subheading">FASTER HIRING TARGET</h4><p class="cs-results_card-text">Designed to reduce hiring time through automated workflows, streamlined approvals and offer generation.</p>',
      )
      .replace(
        '<h3 class="cs-results_card-heading">91%</h3><h4 class="cs-results_card-subheading">User satisfaction score </h4><p class="cs-results_card-text">HR managers and employees rated the platform high for clarity, ease of use, and confidence in actions.</p>',
        '<h3 class="cs-results_card-heading">5 → 1</h3><h4 class="cs-results_card-subheading">UNIFIED HIRING EXPERIENCE</h4><p class="cs-results_card-text">Consolidated fragmented recruitment workflows into one connected enterprise platform.</p>',
      )
      .replace(
        '<h3 class="cs-results_card-heading">+35%</h3><h4 class="cs-results_card-subheading">Brand recognition </h4><p class="cs-results_card-text">Consistent branding and shared visual logic improved recognition of HRWorkCycles as one ecosystem.</p>',
        '<h3 class="cs-results_card-heading">2+</h3><h4 class="cs-results_card-subheading">BETA CUSTOMER ADOPTION</h4><p class="cs-results_card-text">Initially rolled out to two enterprise customers under NDA, alongside Eightfold’s internal recruitment team.</p>',
      )
      .replace(
        '<h3 class="cs-results_card-heading">Awards</h3><h4 class="cs-results_card-subheading">Winning UI &amp; UX Design</h4><p class="cs-results_card-text">Our design project received two Behance awards in UI Design and Experience Design (XD). </p>',
        '<h3 class="cs-results_card-heading">4</h3><h4 class="cs-results_card-subheading">EXISTING CUSTOMER REQUESTS</h4><p class="cs-results_card-text">Four existing customers expressed interest in the ATS, demonstrating early demand and upselling potential.</p>',
      );
    branded = branded
      .replaceAll(
        'https://cdn.prod.website-files.com/658162679bc86c0ec2f2732b/6b11a858032b0de10931605b_6b11a20fb9f865b1c4b3b9eb_3%2520(1).avif',
        '/assets/eightfold-ui-positions.png',
      )
      .replaceAll(
        '/assets/eightfold-accessible-growth.png',
        '/assets/eightfold-ui-positions.png',
      )
      .replaceAll(
        '/assets/eightfold-accessible-growth-v2.png',
        '/assets/eightfold-ui-positions.png',
      )
      .replaceAll(
        '/assets/eightfold-built-to-scale-v3.png',
        '/assets/eightfold-ui-positions.png',
      );
    branded = removeHrWorkCyclesSections(branded);
  }

  const currentHrCase = [
    [hrWorkCyclesPage, '/works/hrworkcycles'],
    [taDashboardsCasePage, '/case/ta-dashboards'],
    [gradworkCasePage, '/case/gradwork'],
    [qtalentCasePage, '/case/qtalent'],
    [sintaCasePage, '/case/sinta'],
  ].find(([active]) => active);
  if (currentHrCase) {
    branded = branded.replace(
      /(<div role="list" class="works-feed_cms-list is-case swiper-wrapper w-dyn-items">)[\s\S]*?(?=<\/div><\/div><div class="services-blog_nav-wrapper">)/,
      (_list, opening) => opening + relatedHrSlides(currentHrCase[1]),
    );
  }

  if (landingPage) {
    branded = removeNavbarDropdownByLabel(branded, 'Services');
    branded = branded.replaceAll(
      'Partnering with enterprise platforms across global markets',
      'Trusted by leading brands.',
    );
    branded = branded.replace(
      /<img\b(?=[^>]*\bsrc="(?:https:\/\/cdn\.prod\.website-files\.com\/65647bbe0d57c8abad78e939\/6a155b3ed75d065fa8afe229_Greif\.avif|\/assets\/eightfold\.svg)")[^>]*>/i,
      '<img loading="eager" src="/assets/eightfold.svg" alt="Eightfold logo" class="trusted_logo" style="height:28px;width:auto;max-width:190px;object-fit:contain">',
    );
    branded = branded
      .replace(/<img\b(?=[^>]*\bdata-superthincr-trusted-logo\b)[^>]*>\s*/gi, '')
      .replace(
        /(<img\b(?=[^>]*\bsrc="\/assets\/eightfold\.svg")[^>]*>)/i,
        `$1${additionalTrustedLogos}`,
      );
    branded = branded.replace(
      /<img\b(?=[^>]*\balt="(?:interprefy logo|players health logo|automattic logo|wordpress logo|Chalhoub group logo)")[^>]*>\s*/gi,
      '',
    );
    branded = branded
      .replaceAll(
        'https://cdn.prod.website-files.com/65647bbe0d57c8abad78e939/69204984a4de7da5c944faff_vlad.avif',
        '/assets/profile-portrait.svg',
      )
      .replaceAll('alt="vlad&#x27;s photo"', 'alt="Team member portrait"')
      .replaceAll(
        'https://www.linkedin.com/in/vlad-gavriluk/',
        'https://www.linkedin.com/in/umesh-d/',
      )
      .replaceAll('>Vladislav Gavriluk<', '>Umesh Dinde<');
    branded = disableLandingPageServiceLinks(branded);
    return removeLandingPageSections(branded);
  }

  return applyCaseHeroTypography(branded);
}

function rewriteDirectory(directory, rootDirectory = directory) {
  let changed = 0;
  let scanned = 0;

  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      const result = rewriteDirectory(path, rootDirectory);
      changed += result.changed;
      scanned += result.scanned;
      continue;
    }
    if (!entry.isFile() || !entry.name.endsWith('.html')) continue;

    scanned += 1;
    const original = readFileSync(path, 'utf8');
    const branded = applyBranding(original, {
      landingPage: path === join(rootDirectory, 'index.html'),
      hrTechPage:
        path === join(rootDirectory, 'industries', 'hr-tech', 'index.html'),
      hrWorkCyclesPage:
        path === join(rootDirectory, 'works', 'hrworkcycles', 'index.html'),
      sintaCasePage:
        path === join(rootDirectory, 'case', 'sinta', 'index.html'),
      taDashboardsCasePage:
        path === join(rootDirectory, 'case', 'ta-dashboards', 'index.html'),
      qtalentCasePage:
        path === join(rootDirectory, 'case', 'qtalent', 'index.html'),
      gradworkCasePage:
        path === join(rootDirectory, 'case', 'gradwork', 'index.html'),
    });
    if (branded !== original) {
      writeFileSync(path, branded);
      changed += 1;
    }
  }

  return { changed, scanned };
}

const currentFile = fileURLToPath(import.meta.url);
if (resolve(process.argv[1] || '') === currentFile) {
  const target = resolve(process.argv[2] || join(dirname(currentFile), 'dist'));
  const result = rewriteDirectory(target);
  console.log(`Applied Superthincr branding to ${result.changed}/${result.scanned} HTML files.`);
}
