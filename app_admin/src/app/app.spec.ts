import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { Authentication } from './services/authentication';

describe('App', () => {

  let mockAuth: jasmine.SpyObj<Authentication>;

  beforeEach(async () => {

    mockAuth = jasmine.createSpyObj('Authentication', [
      'isLoggedIn',
      'getCurrentUser',
      'logout'
    ]);

    mockAuth.isLoggedIn.and.returnValue(false);
    mockAuth.getCurrentUser.and.returnValue(null);

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]),
        { provide: Authentication, useValue: mockAuth }
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the Travlr Getaways brand', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('.navbar-brand')?.textContent
    ).toContain('Travlr Getaways');
  });

  it('should render the Trip Administration heading', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('h2')?.textContent
    ).toContain('Trip Administration');
  });

  it('should contain a router outlet', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('router-outlet')
    ).not.toBeNull();
  });

  it('should display Login when logged out', () => {
    mockAuth.isLoggedIn.and.returnValue(false);

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent)
      .toContain('Login');
  });

  it('should display Logout when logged in', () => {
    mockAuth.isLoggedIn.and.returnValue(true);

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent)
      .toContain('Logout');
  });
});