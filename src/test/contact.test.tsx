import { render, screen, fireEvent } from '@testing-library/react';
import { LanguageProvider } from '@/contexts/LanguageContext';
import Contact from '@/pages/Contact';
it('prepares a contact draft without claiming delivery', () => {
 render(<LanguageProvider><Contact/></LanguageProvider>);
 fireEvent.change(screen.getByLabelText('Full name'),{target:{value:'Ada'}});
 fireEvent.change(screen.getByLabelText('Email'),{target:{value:'ada@example.com'}});
 fireEvent.change(screen.getByLabelText('Your goals'),{target:{value:'More direct bookings'}});
 fireEvent.click(screen.getByRole('button',{name:'Prepare my message'}));
 expect(screen.getByRole('status')).toHaveTextContent('Your draft is ready');
 expect(screen.getByRole('link',{name:'Open my email app ↗'})).toHaveAttribute('href',expect.stringContaining('mailto:info@amtechbj.com'));
 expect(screen.getByRole('link',{name:'Continue on WhatsApp ↗'})).toHaveAttribute('href',expect.stringContaining('https://wa.me/2290191134672?text='));
});
