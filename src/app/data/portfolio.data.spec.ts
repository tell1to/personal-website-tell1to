import { PORTFOLIO } from './portfolio.data';

describe('PORTFOLIO', () => {
  it('should have a unique id for every navigation item', () => {
    const ids = PORTFOLIO.nav.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('should have no empty navigation ids or labels', () => {
    for (const item of PORTFOLIO.nav) {
      expect(item.id.trim().length).toBeGreaterThan(0);
      expect(item.label.trim().length).toBeGreaterThan(0);
    }
  });

  it('should document at least one project, skill group and job', () => {
    expect(PORTFOLIO.projects.length).toBeGreaterThan(0);
    expect(PORTFOLIO.skills.length).toBeGreaterThan(0);
    expect(PORTFOLIO.experience.length).toBeGreaterThan(0);
    expect(PORTFOLIO.education.length).toBeGreaterThan(0);
  });

  it('should fill every section copy', () => {
    for (const copy of Object.values(PORTFOLIO.copy)) {
      expect(copy.eyebrow.trim().length).toBeGreaterThan(0);
      expect(copy.title.trim().length).toBeGreaterThan(0);
      expect(copy.lead.trim().length).toBeGreaterThan(0);
    }
  });

  it('should use a valid social url', () => {
    for (const social of PORTFOLIO.socials) {
      expect(social.url.startsWith('https://')).toBe(true);
    }
  });
});
