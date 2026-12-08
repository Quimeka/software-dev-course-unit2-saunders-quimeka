import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import '../../styles/settings.css';
import { updateAppearance } from '../../services/userService.js';
import ModalWindow from './common/ModalWindow.jsx';

function AppearanceDisplay({ currentUser, theme, setTheme, font, setFont, setMessage, message, setShowModalWindow, showModalWindow }) {
    const navigate = useNavigate();

    useEffect(() => {
        if (!currentUser) {
            navigate('/');
            return;
        }
    }, [currentUser, navigate]);

    //update theme for application
    const handleThemeChange = async (e) => {
        const newTheme = e.target.value;
        setTheme(newTheme);
        try {
            await updateAppearance(currentUser, { theme: newTheme, font });
        } catch {
            setMessage(`We couldn't save your theme preference just now. Please try again in a moment.`);
            setShowModalWindow(true);
        }
    };

    //update font for application
    const handleFontChange = async (e) => {
        const newFont = e.target.value;
        setFont(newFont);
        try {
            await updateAppearance(currentUser, { theme, font: newFont });
        } catch {
            setMessage(`We couldn't save your font preference just now. Please try again in a moment.`);
            setShowModalWindow(true);
        }
    };
    //dropdowns for user preferences (theme, font, size coming soon...)
    return (
        <div className="main" >
            <div>
                <h3>Theme Selection</h3>

                {showModalWindow && (
                    <ModalWindow
                        message={message}
                        onClose={() => setShowModalWindow(false)}>
                    </ModalWindow>
                )}

                <form>
                    <select
                        id="themeSelection"
                        value={theme}
                        onChange={handleThemeChange}
                    >
                        <option value="default">Seafoam Mist (Default)</option>
                        <option value="light">Pure Daylight</option>
                        <option value="parchment">Warm Parchment</option>
                        <option value="sage">Botanical Sage</option>
                        <option value="lavender">Evening Lavender</option>
                        <option value="rose">Blush Clay</option>
                        <option value="dark">Deep Slate (Dark)</option>
                        <option value="midnight">Midnight Onyx</option>
                        <option value="forest">Twilight Pine</option>
                    </select>
                </form>
            </div>
            <div>
                <h3>Font Selection</h3>
                <form>
                    <select
                        id="fontSelection"
                        value={font}
                        onChange={handleFontChange}
                    >
                        <optgroup label="Classic & Literary (Serif)">
                            <option value="Georgia" style={{ fontFamily: 'Georgia, serif' }}>Georgia (Default)</option>
                            <option value="Palatino Linotype" style={{ fontFamily: "'Palatino Linotype', 'Book Antiqua', Palatino, serif" }}>Palatino</option>
                            <option value="Times New Roman" style={{ fontFamily: "'Times New Roman', Times, serif" }}>Times New Roman</option>
                        </optgroup>
                        <optgroup label="Clean & Modern (Sans-Serif)">
                            <option value="Montserrat" style={{ fontFamily: "'Montserrat', sans-serif" }}>Montserrat</option>
                            <option value="Verdana" style={{ fontFamily: 'Verdana, Geneva, sans-serif' }}>Verdana</option>
                            <option value="Tahoma" style={{ fontFamily: 'Tahoma, Geneva, sans-serif' }}>Tahoma</option>
                            <option value="Trebuchet MS" style={{ fontFamily: "'Trebuchet MS', Helvetica, sans-serif" }}>Trebuchet MS</option>
                            <option value="Arial" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>Arial</option>
                        </optgroup>
                        <optgroup label="Typewriter (Monospace)">
                            <option value="Courier New" style={{ fontFamily: "'Courier New', Courier, monospace" }}>Courier New</option>
                            <option value="Lucida Console" style={{ fontFamily: "'Lucida Console', Monaco, monospace" }}>Lucida Console</option>
                        </optgroup>
                    </select>
                </form>
            </div>
        </div>
    );

}

export default AppearanceDisplay;
