import Appshell from './Appshell';
import Container from './Container';
import ContactHeader from './ContactHeader';
import ContactForm from './ContactForm';
import ContactDetails from './ContactDetails';

export default function Contact() {
  return (
    <Appshell>
      <Container className="flex flex-col gap-8 py-10 md:py-14">
        <ContactHeader />
        {/* Details + form: stacked below lg, fixed details column from lg up */}
        <div className="grid items-start gap-6 lg:grid-cols-[360px_1fr] lg:gap-8">
          <ContactDetails />
          <ContactForm />
        </div>
      </Container>
    </Appshell>
  );
}
