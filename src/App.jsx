import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout'; // Import the new Layout component
import Home from './pages/Home';
import Demo from './pages/Demo';
import ComingSoon from './pages/ComingSoon';

function App() {
  return (
    <Router>
      <Layout> {/* Wrap the Routes with the Layout component */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/demo" element={<ComingSoon />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;