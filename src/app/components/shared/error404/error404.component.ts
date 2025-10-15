import { Component, OnInit } from'@angular/core';
import { Router } from '@angular/router';

@Component({
selector: 'app-error404 ',
standalone: true,
imports: [],
templateUrl:'./error404.component.html',
styleUrl: './error404.component.scss'
})

export class error404Component implements OnInit {

constructor(private router: Router) {}

ngOnInit(): void {
if (this.router.url  === '/error404') {
this.router.navigateByUrl('/error404', { replaceUrl: true });
}
}

getImage2(): string {
return 'assets/images/error404.png';
}

navigateToCharacters(): void {
this.router.navigate(['/characters']);
}
}