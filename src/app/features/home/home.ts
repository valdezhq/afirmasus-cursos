import { Component } from '@angular/core';
import { Courses } from '../courses/courses';
import { AboutUs } from '../about-us/about-us';
import { Services } from '../services/services';

@Component({
  imports: [
    Courses,
    AboutUs,
    Services
  ],
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home {}
