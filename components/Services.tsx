import { ShieldCheck, Lock, Cloud, Users } from "lucide-react";

const Services = () => {
  return (
    <section className="py-10 px-4 md:px-12 bg-white">
      <h2 className="text-2xl md:text-4xl font-semibold text-center mb-8 text-black">
        Our Services
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {/* Service Card 1 */}
        <div className="flex flex-col items-center bg-[#F8F9FA] p-6 rounded-lg shadow">
          <ShieldCheck size={40} className="text-blue-600 mb-4" />
          <h3 className="font-bold text-lg mb-2 text-black">Secure Storage</h3>
          <p className="text-center text-gray-600 text-sm">
            Your data is encrypted and stored securely with industry-leading
            standards.
          </p>
        </div>
        {/* Service Card 2 */}
        <div className="flex flex-col items-center bg-[#F8F9FA] p-6 rounded-lg shadow">
          <Lock size={40} className="text-green-600 mb-4" />
          <h3 className="font-bold text-lg mb-2 text-black">
            Privacy Protection
          </h3>
          <p className="text-center text-gray-600 text-sm">
            We prioritize your privacy with robust access controls and
            zero-knowledge policies.
          </p>
        </div>
        {/* Service Card 3 */}
        <div className="flex flex-col items-center bg-[#F8F9FA] p-6 rounded-lg shadow">
          <Cloud size={40} className="text-purple-600 mb-4" />
          <h3 className="font-bold text-lg mb-2 text-black">Cloud Backup</h3>
          <p className="text-center text-gray-600 text-sm">
            Automatic cloud backups ensure your information is always safe and
            accessible.
          </p>
        </div>
        {/* Service Card 4 */}
        <div className="flex flex-col items-center bg-[#F8F9FA] p-6 rounded-lg shadow">
          <Users size={40} className="text-orange-600 mb-4" />
          <h3 className="font-bold text-lg mb-2 text-black">
            Team Collaboration
          </h3>
          <p className="text-center text-gray-600 text-sm">
            Collaborate securely with your team using our easy sharing and
            permission tools.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
