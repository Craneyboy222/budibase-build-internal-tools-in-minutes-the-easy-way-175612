import React from 'react';
import { Spinner } from 'react-bootstrap';

const Loading: React.FC = () => {
  return (
    <div className="flex justify-center items-center h-full">
      <Spinner animation="border" role="status" aria-label="Loading">
        <span className="sr-only">Loading...</span>
      </Spinner>
    </div>
  );
};

export default Loading;
