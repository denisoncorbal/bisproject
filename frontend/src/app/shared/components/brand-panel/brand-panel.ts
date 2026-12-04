import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { MatDivider } from '@angular/material/divider';
import { Stat } from '../stat/stat';

@Component({
  imports: [NgOptimizedImage, MatDivider, Stat],
  selector: 'app-brand-panel',
  styleUrl: './brand-panel.scss',
  templateUrl: './brand-panel.html',
})
export class BrandPanel {}
