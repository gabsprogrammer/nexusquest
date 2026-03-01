import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('NexusQuest Mobile App UI', () => {

    it('renders the Hero Profile information correctly', () => {
        render(<App />);
        const heroName = screen.getByLabelText('Hero Name');
        expect(heroName).toBeInTheDocument();
        expect(heroName).toHaveTextContent('Nexus Hero');
    });

    it('navigates seamlessly between Bottom Tabs (Combat, Store, Profile)', () => {
        render(<App />);

        // Default tab is combat
        expect(screen.getByLabelText('Combat Screen')).toBeInTheDocument();

        // Navigate to Store
        fireEvent.click(screen.getByLabelText('Store Tab'));
        expect(screen.getByLabelText('Store Screen')).toBeInTheDocument();
        expect(screen.queryByLabelText('Combat Screen')).not.toBeInTheDocument();

        // Navigate to Profile
        fireEvent.click(screen.getByLabelText('Profile Tab'));
        expect(screen.getByLabelText('Profile Screen')).toBeInTheDocument();
    });

    it('allows the hero to attack the monster in Combat Tab', () => {
        render(<App />);

        // Switch to combat
        fireEvent.click(screen.getByLabelText('Combat Tab'));

        const attackBtn = screen.getByLabelText('Attack Button');
        const monsterHp = screen.getByLabelText('Monster HP');

        expect(attackBtn).not.toBeDisabled();
        expect(monsterHp).toHaveTextContent('50');

        // Click attack
        fireEvent.click(attackBtn);

        // HP should be less than 50 now (because of random damage math)
        expect(monsterHp.textContent).not.toBe('HP: 50 / 50');
    });

});
