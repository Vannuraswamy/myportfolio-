import { Component, AfterViewInit, ViewChildren, QueryList, ElementRef } from '@angular/core';

declare var particlesJS: any;
declare var Chart: any;
declare var VanillaTilt: any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements AfterViewInit {
  title = 'portfolio';

  @ViewChildren('tiltEl') tiltElements!: QueryList<ElementRef>;

  ngAfterViewInit() {
    this.initParticles();
    this.initChart();
    this.initTilt();
  }

  initParticles() {
    if (typeof particlesJS !== 'undefined') {
      particlesJS('particles-js', {
        "particles": {
          "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
          "color": { "value": "#3b82f6" },
          "shape": { "type": "circle" },
          "opacity": { "value": 0.5, "random": false },
          "size": { "value": 3, "random": true },
          "line_linked": { "enable": true, "distance": 150, "color": "#3b82f6", "opacity": 0.4, "width": 1 },
          "move": { "enable": true, "speed": 3, "direction": "none", "random": false, "straight": false, "out_mode": "out", "bounce": false }
        },
        "interactivity": {
          "detect_on": "canvas",
          "events": {
            "onhover": { "enable": true, "mode": "repulse" },
            "onclick": { "enable": true, "mode": "push" },
            "resize": true
          },
          "modes": {
            "repulse": { "distance": 100, "duration": 0.4 },
            "push": { "particles_nb": 4 }
          }
        },
        "retina_detect": true
      });
    }
  }

  initChart() {
    const canvas = document.getElementById('skillsRadarChart') as HTMLCanvasElement;
    if (canvas && typeof Chart !== 'undefined') {
      new Chart(canvas, {
        type: 'radar',
        data: {
          labels: ['Angular', 'ASP.NET Core', 'SQL Server', 'JavaScript', 'HTML/CSS', 'Agile/Scrum'],
          datasets: [{
            label: 'Skill Level',
            data: [90, 85, 80, 85, 95, 90],
            backgroundColor: 'rgba(59, 130, 246, 0.2)',
            borderColor: 'rgba(59, 130, 246, 1)',
            pointBackgroundColor: 'rgba(59, 130, 246, 1)',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: 'rgba(59, 130, 246, 1)'
          }]
        },
        options: {
          scales: {
            r: {
              angleLines: { color: 'rgba(0, 0, 0, 0.1)' },
              grid: { color: 'rgba(0, 0, 0, 0.1)' },
              pointLabels: { color: '#475569', font: { size: 12, family: "'Inter', sans-serif" } },
              ticks: { display: false, min: 0, max: 100 }
            }
          },
          plugins: { legend: { display: false } }
        }
      });
    }
  }

  initTilt() {
    if (typeof VanillaTilt !== 'undefined' && this.tiltElements) {
      const elements = this.tiltElements.map(e => e.nativeElement);
      VanillaTilt.init(elements, {
        max: 10,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
      });
    }
  }
}
