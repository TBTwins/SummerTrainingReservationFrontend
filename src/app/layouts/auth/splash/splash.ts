import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-splash',
  templateUrl: './splash.html',
  styleUrls: ['./splash.css'] // Fixed typo: `styleUrl` -> `styleUrls`
})
export class Splash implements OnInit {
  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        const splashWrapper = document.getElementById('splash-wrapper');
        if (splashWrapper) {
          splashWrapper.classList.add('fade-out');
          setTimeout(() => {
            // Additional logic here
          this.router.navigate(['/login']);
          }, 500); // Adjust timing as needed
          
        }
      }, 3000); // Adjust timing as needed
    }
  }
}