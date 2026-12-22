import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App]
    }).compileComponents();
  });

  function render() {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    return { app: fixture.componentInstance, page: fixture.nativeElement as HTMLElement };
  }

  it('should greet the visitor and show the full name', () => {
    const { page } = render();
    expect(page.querySelector('h1')?.textContent).toContain('Adrian');
    expect(page.querySelector('footer')?.textContent).toContain('Adrian De la Puente Huamaní');
  });

  it('should list the five projects, starting with the store', () => {
    const { app, page } = render();
    expect(app.projects[0].id).toBe('ecommerce');
    expect(page.querySelectorAll('#proyectos swiper-slide').length).toBe(5);
  });

  it('should open a README with its capture and close it', () => {
    const fixture = TestBed.createComponent(App);
    const page = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
    expect(page.querySelector('#project-readme')).toBeNull();

    fixture.componentInstance.selectProject('retrojump', false);
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    expect(page.querySelector('#project-readme h3')?.textContent).toContain('RetroJump');
    expect(page.querySelector('#project-readme img')?.getAttribute('src')).toBe('capturas/retrojump.webp');

    fixture.componentInstance.closeProjectDetail();
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    expect(page.querySelector('#project-readme')).toBeNull();
  });

  it('should render one slide per certificate', () => {
    const { app, page } = render();
    expect(page.querySelectorAll('#certificados swiper-slide').length).toBe(app.certificates.length);
  });

  it('should close the mobile menu after choosing a section', () => {
    const { app, page } = render();
    app.menuOpen = true;
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    let linkBlocked = true;
    page.addEventListener('click', (event) => {
      linkBlocked = event.defaultPrevented;
      event.preventDefault();
    });
    page.querySelector('#menu a')?.dispatchEvent(click);
    expect(app.menuOpen).toBeFalse();
    expect(linkBlocked).toBeFalse();
  });

  it('should switch between light, dark and system themes', () => {
    const { app } = render();
    app.setTheme('oscuro');
    expect(document.documentElement.dataset['tema']).toBe('oscuro');
    app.setTheme('sistema');
    expect(document.documentElement.dataset['tema']).toBeUndefined();
  });
});
