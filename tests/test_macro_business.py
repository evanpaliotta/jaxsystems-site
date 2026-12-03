import unittest
from pathlib import Path

PUBLIC = Path(__file__).resolve().parents[1] / 'public'


class MacroBusinessPageTest(unittest.TestCase):
    def test_page_frames_the_selector_as_one_connected_business_system(self):
        html = (PUBLIC / 'ways-we-help.html').read_text()
        self.assertIn('See the seven systems, then start where it strains.', html)
        self.assertIn('Every business runs on the same seven systems: Leads In, New Work Started, Work Delivered, Money Collected, Customers Kept, Team Coordinated, and Everything Visible.', html)
        self.assertIn('When one system slips, the others feel it.', html)
        self.assertIn('Explore the connected parts of your business.', html)

    def test_onboarding_panel_reads_as_a_broad_start_system_not_just_quote_follow_up(self):
        html = (PUBLIC / 'ways-we-help.html').read_text()
        self.assertIn('Give new work a visible path from "yes" to "scheduled".', html)
        self.assertIn('Examples: intake forms, signatures, deposits, scope confirmation, and the delivery handoff.', html)
        self.assertNotIn('Keep warm quotes from fading into callbacks and memory.', html)

    def test_mobile_tab_rail_styles_live_in_a_page_specific_stylesheet(self):
        html = (PUBLIC / 'ways-we-help.html').read_text()
        self.assertIn('macro-business.css', html)

        css = (PUBLIC / 'macro-business.css').read_text()
        self.assertIn('.area-trigger-list', css)
        self.assertIn('overflow-x: auto', css)
        self.assertIn('scroll-snap-type: x proximity', css)
        self.assertIn('min-height: 44px', css)

    def test_button_labels_are_centered_across_the_site(self):
        rules = {
            'site.css': ['button', 'button.pill'],
            'offer-experience.css': ['.area-trigger'],
            'how-we-help.html': ['#industry-toggle', '#industry-options button', '.header-cta,.cta'],
            'how-we-help.css': ['.site-nav .help-toggle'],
        }
        import re
        for filename, selectors in rules.items():
            stylesheet = (PUBLIC / filename).read_text()
            for selector in selectors:
                with self.subTest(filename=filename, selector=selector):
                    self.assertRegex(
                        stylesheet,
                        re.escape(selector) + r'\s*\{[^}]*text-align:\s*center',
                    )


if __name__ == '__main__':
    unittest.main()
