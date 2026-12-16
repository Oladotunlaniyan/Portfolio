"use client";

const Newsletter = () => {
  return (
    <div className="py-20 px-6 bg-white dark:bg-black text-center align-middle transition-colors">
      <div className="max-w-4xl mx-auto text-center">
        {/* Section Header */}
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
          Subscribe to my Newsletter
        </h2>
        <p className="text-lg text-gray-600 dark:text-neutral-400 mb-8 leading-relaxed">
          I spend most of my time making content like blog posts, video tutorials, courses, speaking at conferences or delivering workshops. If you&apos;re interested in web development ecosystem work, or you just want to be up to date with my activities, subscribe here.
        </p>

        {/* Newsletter Embed */}
        <div className="justify-center align-middle text-center">
          <iframe
            src="https://laniyanabdulqawi.substack.com/embed"
            className="w-full h-full min-h-[320px] border-0"
            title="Newsletter Subscription"
          />
        </div>
      </div>
    </div>
  );
};

export default Newsletter;
