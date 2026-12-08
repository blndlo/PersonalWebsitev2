import Appshell from './Appshell';
import Container from './Container';
import HomePicture from './HomePicture';
import HomeContent from './HomeContent';
import Skills from './Skills';
import Certifications from './Certifications';
import Interests from './Interests';

export default function Home() {
  return (
    <Appshell>
      <Container className="flex flex-col gap-8 py-10 md:py-14">
        {/* Photo + intro: stacked below lg, fixed photo column from lg up */}
        <section className="grid items-start gap-8 lg:grid-cols-[280px_1fr] lg:gap-12">
          <HomePicture />
          <HomeContent />
        </section>
        <Skills />
        <Certifications />
        <Interests />
      </Container>
    </Appshell>
  );
}
