
import React, { useState } from 'react';
import Header from './components/Header';
import ContentGenerator from './components/ContentGenerator';
import GeneratedContent from './components/GeneratedContent';
import SubscriptionPlans from './components/SubscriptionPlans';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [generatedContent, setGeneratedContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          <ContentGenerator 
            setIsLoading={setIsLoading}
            setError={setError}
            setGeneratedContent={setGeneratedContent}
          />
          <GeneratedContent 
            content={generatedContent}
            isLoading={isLoading}
            error={error}
          />
          <SubscriptionPlans />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
