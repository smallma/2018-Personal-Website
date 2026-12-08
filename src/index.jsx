import React from 'react';
import { createRoot } from 'react-dom/client';

import './styles/index.scss';
import Main from './js/containers/index.jsx'


createRoot(document.getElementById('app')).render(<Main />);
