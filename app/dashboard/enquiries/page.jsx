import { Search, Filter, Mail, Phone, MoreVertical, Building2, User, Clock } from 'lucide-react';
import prisma from '@/lib/prisma';
import { formatDistanceToNow } from 'date-fns';

async function getEnquiries() {
  try {
    return await prisma.enquiries.findMany({
      orderBy: { created_at: 'desc' },
      include: {
        properties: { select: { title: true } },
        users: { select: { first_name: true, last_name: true, email: true, phone_number: true } }
      }
    });
  } catch (error) {
    console.error('Failed to fetch enquiries:', error);
    return [];
  }
}

export default async function EnquiriesPage() {
  const enquiries = await getEnquiries();

  const getStatusColor = (status) => {
    switch (status) {
      case 'New': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Contacted': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'Converted': return 'bg-green-50 text-green-700 border-green-200';
      case 'Closed': return 'bg-gray-100 text-gray-700 border-gray-300';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Enquiries & Leads</h1>
          <p className="text-gray-500 mt-1">Manage prospective tenants and property inquiries.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col md:flex-row h-[calc(100vh-200px)] min-h-[600px]">
        {/* Left List Pane */}
        <div className="w-full md:w-1/3 border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200 space-y-3">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm bg-gray-50 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
                placeholder="Search leads..."
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              <button className="px-3 py-1 bg-gray-900 text-white text-xs font-medium rounded-full whitespace-nowrap">All Leads</button>
              <button className="px-3 py-1 bg-white border border-gray-300 text-gray-700 text-xs font-medium rounded-full whitespace-nowrap hover:bg-gray-50">New (3)</button>
              <button className="px-3 py-1 bg-white border border-gray-300 text-gray-700 text-xs font-medium rounded-full whitespace-nowrap hover:bg-gray-50">Contacted</button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {enquiries.length > 0 ? (
              <ul className="divide-y divide-gray-100">
                {enquiries.map((enq, index) => (
                  <li 
                    key={enq.id} 
                    className={`p-4 cursor-pointer transition-colors ${index === 0 ? 'bg-blue-50/50' : 'hover:bg-gray-50'}`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-semibold text-gray-900 text-sm">
                        {enq.users ? `${enq.users.first_name} ${enq.users.last_name}` : 'Unknown Prospect'}
                      </h3>
                      <span className="text-xs text-gray-500 whitespace-nowrap">
                        {formatDistanceToNow(new Date(enq.created_at), { addSuffix: true })}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mb-2 font-medium flex items-center gap-1">
                      <Building2 className="h-3 w-3" />
                      {enq.properties?.title ?? 'Unknown Property'}
                    </p>
                    <p className="text-sm text-gray-500 line-clamp-2">{enq.message}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border ${getStatusColor(enq.status)}`}>
                        {enq.status}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-8 text-center text-gray-500">
                <p>No enquiries found.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Details Pane - Mocking the first item's detail view for now */}
        <div className="hidden md:flex w-full md:w-2/3 flex-col bg-gray-50/50">
          {enquiries.length > 0 ? (
            <>
              <div className="p-6 border-b border-gray-200 bg-white flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl font-bold text-gray-900">
                      {enquiries[0].users ? `${enquiries[0].users.first_name} ${enquiries[0].users.last_name}` : 'Unknown Prospect'}
                    </h2>
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(enquiries[0].status)}`}>
                      {enquiries[0].status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1.5"><Mail className="h-4 w-4 text-gray-400" /> {enquiries[0].users?.email || 'N/A'}</span>
                    {enquiries[0].users?.phone_number && (
                      <span className="flex items-center gap-1.5"><Phone className="h-4 w-4 text-gray-400" /> {enquiries[0].users.phone_number}</span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <select 
                    className="border border-gray-300 text-gray-700 text-sm rounded-lg px-3 py-2 bg-white outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    defaultValue={enquiries[0].status}
                  >
                    <option value="New">Mark as New</option>
                    <option value="Contacted">Mark as Contacted</option>
                    <option value="Converted">Mark as Converted</option>
                    <option value="Closed">Close Lead</option>
                  </select>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">Interested In</h3>
                  <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg border border-gray-100">
                    <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 shrink-0">
                      <Building2 className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{enquiries[0].properties?.title ?? 'Unknown Property'}</p>
                      <p className="text-sm text-blue-600 hover:underline cursor-pointer">View Property Listing</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                  <h3 className="text-sm font-semibold text-gray-900 px-5 pt-5 mb-3 uppercase tracking-wider">Message</h3>
                  <div className="px-5 pb-5">
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 text-gray-700 text-sm whitespace-pre-wrap">
                      {enquiries[0].message}
                    </div>
                    <div className="mt-3 text-xs text-gray-500 flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      Received on {new Date(enquiries[0].created_at).toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
                  <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wider">Reply</h3>
                  <textarea 
                    className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                    rows={4}
                    placeholder="Type your response to the prospect..."
                  ></textarea>
                  <div className="mt-3 flex justify-end">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors">
                      <Mail className="h-4 w-4" />
                      Send Email Reply
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
              <Mail className="h-16 w-16 mb-4 text-gray-300" />
              <p className="text-lg font-medium text-gray-900">Select an enquiry</p>
              <p>Choose an item from the list to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
