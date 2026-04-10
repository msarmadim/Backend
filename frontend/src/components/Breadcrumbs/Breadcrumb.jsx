import { Link } from 'react-router-dom';
import IconButton from '@mui/material/IconButton';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const Breadcrumb = ({ pageName, showBackLink = false }) => {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        {/* Conditionally show the back arrow icon */}
        {showBackLink && (
          <IconButton onClick={() => window.history.back()} aria-label="back">
            <ArrowBackIcon />
          </IconButton>
        )}
        
        <h2 className="text-title-md2 font-semibold text-black dark:text-white">
          {pageName}
        </h2>
      </div>

     
    </div>
  );
};

export default Breadcrumb;
