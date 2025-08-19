import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { CurrencyPipe } from '@angular/common';
import { UpperCasePipe } from '@angular/common';
import { DecimalPipe } from '@angular/common';
import { LowerCasePipe } from '@angular/common';
import { SlicePipe } from '@angular/common';
import { PercentPipe } from '@angular/common';
import { CommonModule } from '@angular/common';
import { TitleCasePipe } from '@angular/common';
@Component({
  selector: 'app-pipes-component',
  imports: [DatePipe, CurrencyPipe, UpperCasePipe, LowerCasePipe, DecimalPipe, PercentPipe, SlicePipe, TitleCasePipe],
  templateUrl: './pipes-component.html',
  styleUrl: './pipes-component.css'
})
export class PipesComponent {

  // declaring variables where values needs basic transformation
  todaysDate: Date = new Date();
  productPrice: number = 1234.56;
  welcomeMessage: string = 'Welcome to Angular Pipes!';
  productRating: number = 4.5678;
  discount: number = 0.25;
  productName: string = 'Angular E Book';

}