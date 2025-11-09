import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import NoteApp from './components/NoteApp';

const root = createRoot(document.getElementById('root'));
root.render(<NoteApp />);