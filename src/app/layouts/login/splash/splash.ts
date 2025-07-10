import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-splash',
  imports: [CommonModule, RouterModule],
  templateUrl: './splash.html',
  styleUrl: './splash.css'
})
export class Splash implements OnInit {
   constructor(private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
   ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)){
     setTimeout(() => {
      const splashWrapper = document.getElementById('splash-wrapper');
      
      if (splashWrapper) {
        splashWrapper.classList.add('fade-out');
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1000); 
      } else {
        this.router.navigate(['/login']);
      }
    }, 1000);

  }
    // setTimeout(() => {
    //   this.router.navigate(['/login']); 
    // }, 2000);
  }

}
