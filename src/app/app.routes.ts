import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Wish } from './features/wish/wish';
import { Pagenotfound } from './features/pagenotfound/pagenotfound';
import { BestDeals } from './features/best-deals/best-deals';
import { Contact } from './features/contact/contact';
import { Donate } from './features/donate/donate';
import { Testimonial } from './features/testimonial/testimonial';

export const routes: Routes = [
 { path:'home',component:Home},
 { path:'',component:Home},
 { path:'wish',component:Wish},
 { path:'best-deals',component:BestDeals},
 { path:'donate',component:Donate},
 { path:'testimonial',component:Testimonial},
 { path:'contact',component:Contact},
 { path:'*',component:Pagenotfound}

];
