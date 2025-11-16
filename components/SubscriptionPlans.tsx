
import React from 'react';
import { CheckIcon } from './IconComponents';

const Plan: React.FC<{ title: string; price: string; features: string[]; popular?: boolean }> = ({ title, price, features, popular }) => (
  <div className={`relative bg-slate-800 border ${popular ? 'border-fuchsia-500' : 'border-slate-700'} rounded-2xl p-8 flex flex-col`}>
    {popular && (
      <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
        <span className="bg-fuchsia-500 text-white text-xs font-semibold px-4 py-1 rounded-full uppercase">Most Popular</span>
      </div>
    )}
    <h3 className="text-xl font-bold text-center text-white">{title}</h3>
    <p className="mt-2 text-center text-slate-400">
      <span className="text-4xl font-extrabold text-white">${price}</span>/month
    </p>
    <ul className="mt-8 space-y-4 flex-grow">
      {features.map((feature, index) => (
        <li key={index} className="flex items-start">
          <CheckIcon className="w-6 h-6 text-cyan-400 mr-3 flex-shrink-0" />
          <span className="text-slate-300">{feature}</span>
        </li>
      ))}
    </ul>
    <button className={`mt-8 w-full font-bold py-3 px-6 rounded-lg transition duration-300 ${popular ? 'bg-gradient-to-r from-cyan-500 to-fuchsia-500 text-white hover:opacity-90' : 'bg-slate-700 hover:bg-slate-600 text-slate-100'}`}>
      Choose Plan
    </button>
  </div>
);

const SubscriptionPlans: React.FC = () => {
  const plans = [
    {
      title: 'Starter',
      price: '9',
      features: [
        '10,000 words per month',
        'Access to all content types',
        'Standard tones of voice',
        'Community support',
      ],
    },
    {
      title: 'Pro',
      price: '29',
      features: [
        '50,000 words per month',
        'Access to all content types',
        'Advanced & custom tones',
        'Priority email support',
        'Content history',
      ],
      popular: true,
    },
    {
      title: 'Business',
      price: '79',
      features: [
        'Unlimited words',
        'Access to all content types',
        'Team collaboration features',
        'Dedicated account manager',
        'API Access',
      ],
    },
  ];

  return (
    <section id="pricing">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-white">Find the Perfect Plan</h2>
        <p className="mt-2 text-slate-400">Start for free, then upgrade as you grow.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <Plan key={index} {...plan} />
        ))}
      </div>
    </section>
  );
};

export default SubscriptionPlans;
