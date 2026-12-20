import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render portfolio heading', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Adrian De la Puente Huamaní');
  });

  it('should open and close project README panel when selecting a project', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('#project-readme')).toBeNull();

    app.selectProject('retrojump', false);
    fixture.detectChanges();

    const readmePanel = compiled.querySelector('#project-readme');
    expect(readmePanel).not.toBeNull();
    expect(readmePanel?.textContent).toContain('RetroJump (Unity 2D)');

    app.closeProjectDetail();
    fixture.detectChanges();
    expect(compiled.querySelector('#project-readme')).toBeNull();
  });
});
