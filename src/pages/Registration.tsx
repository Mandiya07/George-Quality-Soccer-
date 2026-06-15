export default function Registration() {
  return (
    <div className="bg-gray-50 py-20 w-full">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-heading text-gqs-blue mb-4">Academy Registration</h1>
          <p className="text-gray-600">Join George Quality Soccer. Please fill out the form below completely.</p>
        </div>
        
        <div className="bg-white p-8 md:p-12 rounded-xl shadow-sm border border-gray-100">
          <form className="space-y-10">
            
            {/* Player Information */}
            <div>
              <h3 className="text-xl font-bold font-heading text-gqs-blue border-b border-gray-200 pb-3 mb-6">Player Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                  <input type="text" required className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-gqs-gold focus:border-gqs-gold outline-none bg-gray-50" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth *</label>
                  <input type="date" required className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-gqs-gold focus:border-gqs-gold outline-none bg-gray-50" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Gender *</label>
                  <select required className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-gqs-gold focus:border-gqs-gold outline-none bg-gray-50">
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Position</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-gqs-gold focus:border-gqs-gold outline-none bg-gray-50">
                    <option value="">Select Position</option>
                    <option value="gk">Goalkeeper</option>
                    <option value="def">Defender</option>
                    <option value="mid">Midfielder</option>
                    <option value="fwd">Forward</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Current School</label>
                  <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-gqs-gold focus:border-gqs-gold outline-none bg-gray-50" />
                </div>
              </div>
            </div>

            {/* Parent Information */}
            <div>
              <h3 className="text-xl font-bold font-heading text-gqs-blue border-b border-gray-200 pb-3 mb-6">Parent/Guardian Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Parent Name *</label>
                  <input type="text" required className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-gqs-gold focus:border-gqs-gold outline-none bg-gray-50" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Relationship to Player *</label>
                  <input type="text" required className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-gqs-gold focus:border-gqs-gold outline-none bg-gray-50" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                  <input type="tel" required className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-gqs-gold focus:border-gqs-gold outline-none bg-gray-50" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                  <input type="email" required className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-gqs-gold focus:border-gqs-gold outline-none bg-gray-50" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Home Address</label>
                  <textarea rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-gqs-gold focus:border-gqs-gold outline-none bg-gray-50 resize-none"></textarea>
                </div>
              </div>
            </div>

            {/* Medical Information */}
            <div>
              <h3 className="text-xl font-bold font-heading text-gqs-blue border-b border-gray-200 pb-3 mb-6">Medical Information</h3>
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Allergies or Medical Conditions</label>
                  <textarea rows={3} placeholder="Please list any allergies or medical conditions we should be aware of. Write 'None' if applicable." className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-gqs-gold focus:border-gqs-gold outline-none bg-gray-50 resize-none"></textarea>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Emergency Contact Name *</label>
                    <input type="text" required className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-gqs-gold focus:border-gqs-gold outline-none bg-gray-50" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Emergency Contact Phone *</label>
                    <input type="tel" required className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-gqs-gold focus:border-gqs-gold outline-none bg-gray-50" />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-200">
              <label className="flex items-start gap-3 mb-8 cursor-pointer">
                <input type="checkbox" required className="mt-1 w-4 h-4 text-gqs-blue focus:ring-gqs-gold border-gray-300 rounded" />
                <span className="text-sm text-gray-600">I confirm that all information provided is accurate. I understand that submitting this form does not guarantee a spot in the academy, and I agree to be contacted by George Quality Soccer regarding this application.</span>
              </label>
              <button type="submit" className="w-full bg-gqs-blue text-white font-bold font-heading text-lg py-4 rounded-sm hover:bg-gqs-black shadow-lg hover:shadow-xl transition-all">
                Submit Registration
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
