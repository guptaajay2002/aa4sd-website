const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-10">

        <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-10 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-bold mb-6 dark:text-white">
            Fill The Form Below
          </h2>

          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <input type="text" placeholder="Your name" className="input-style" />
              <input type="email" placeholder="Your email" className="input-style" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <input type="text" placeholder="Phone number" className="input-style" />
              <input type="text" placeholder="Subject" className="input-style" />
            </div>

            <textarea rows="6" placeholder="Write message" className="input-style"></textarea>

            <button className="bg-blue-700 text-white px-8 py-3 rounded-full">
              Submit Form
            </button>
          </form>
        </div>

        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl">
          <h3 className="text-xl font-semibold mb-6 dark:text-white">
            Contact Info
          </h3>

          <p className="dark:text-gray-300">Email: info@aa4sd.org</p>

          <div className="mt-14 rounded-xl overflow-hidden">
            <iframe
              title="map"
               src="https://www.google.com/maps?q=India&output=embed"
              className="w-full h-64"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
