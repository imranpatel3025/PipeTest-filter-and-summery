import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { ProductDashboardComponent } from './components/product-dashboard/product-dashboard.component';
import { FilterPipe } from './pipes/filter.pipe';
import { SummeryPipe } from './pipes/summery.pipe';


@NgModule({
  declarations: [
    AppComponent,
    ProductDashboardComponent,
    FilterPipe,
    SummeryPipe
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
