import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { 
  ChevronLeft, CreditCard, Smartphone, Building2, 
  Check, Lock, ShieldCheck, Clock, Calendar, MapPin,
  Ticket, User, Mail, Phone
} from 'lucide-react';

const ticketData = {
  event: {
    title: 'Prateek Kuhad Live in Concert',
    date: 'Feb 15, 2024',
    time: '7:00 PM',
    venue: 'NSCI Dome, Worli',
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&h=200&fit=crop',
  },
  ticket: {
    type: 'Gold',
    price: 2499,
    quantity: 2,
  },
};

const paymentMethods = [
  { id: 'card', name: 'Credit / Debit Card', icon: CreditCard },
  { id: 'upi', name: 'UPI', icon: Smartphone },
  { id: 'netbanking', name: 'Net Banking', icon: Building2 },
];

const steps = ['Select Tickets', 'Your Details', 'Payment', 'Confirmation'];

const Checkout = () => {
  const { id } = useParams();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
    upiId: '',
  });

  const subtotal = ticketData.ticket.price * ticketData.ticket.quantity;
  const platformFee = Math.round(subtotal * 0.02);
  const total = subtotal + platformFee;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNextStep = () => {
    setCurrentStep(Math.min(3, currentStep + 1));
  };

  const handlePrevStep = () => {
    setCurrentStep(Math.max(0, currentStep - 1));
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="noise-overlay" />
      
      <Navbar />
      
      <main className="flex-1 pt-20 lg:pt-24 pb-12">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          {/* Back Button */}
          <Link 
            to={`/event/${id || '1'}`} 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Event
          </Link>

          {/* Progress Steps */}
          <div className="mb-10">
            <div className="flex items-center justify-between relative">
              {/* Progress Line */}
              <div className="absolute left-0 right-0 top-4 h-0.5 bg-border">
                <div 
                  className="h-full bg-gradient-primary transition-all duration-500"
                  style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                />
              </div>

              {/* Steps */}
              {steps.map((step, index) => (
                <div key={step} className="relative z-10 flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-medium text-sm transition-all ${
                    index <= currentStep 
                      ? 'bg-gradient-primary text-primary-foreground' 
                      : 'bg-secondary text-muted-foreground'
                  }`}>
                    {index < currentStep ? <Check className="w-4 h-4" /> : index + 1}
                  </div>
                  <span className={`text-xs mt-2 hidden sm:block ${index <= currentStep ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Step 1: Your Details */}
              {currentStep === 1 && (
                <div className="glass-card p-6 lg:p-8 animate-fade-in">
                  <h2 className="font-display text-2xl font-bold mb-6 flex items-center gap-3">
                    <User className="w-6 h-6 text-primary" />
                    Your Details
                  </h2>

                  <div className="space-y-5">
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3 rounded-xl bg-secondary border border-transparent focus:border-primary/50 text-sm placeholder:text-muted-foreground outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl bg-secondary border border-transparent focus:border-primary/50 text-sm placeholder:text-muted-foreground outline-none transition-all"
                      />
                      <p className="text-xs text-muted-foreground mt-2">Tickets will be sent to this email</p>
                    </div>

                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl bg-secondary border border-transparent focus:border-primary/50 text-sm placeholder:text-muted-foreground outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Payment */}
              {currentStep === 2 && (
                <div className="glass-card p-6 lg:p-8 animate-fade-in">
                  <h2 className="font-display text-2xl font-bold mb-6 flex items-center gap-3">
                    <CreditCard className="w-6 h-6 text-primary" />
                    Payment Method
                  </h2>

                  {/* Payment Method Selection */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {paymentMethods.map((method) => {
                      const Icon = method.icon;
                      return (
                        <button
                          key={method.id}
                          onClick={() => setSelectedPayment(method.id)}
                          className={`p-4 rounded-xl text-center transition-all ${
                            selectedPayment === method.id
                              ? 'bg-gradient-primary text-primary-foreground'
                              : 'bg-secondary/50 hover:bg-secondary text-muted-foreground'
                          }`}
                        >
                          <Icon className="w-5 h-5 mx-auto mb-2" />
                          <span className="text-xs font-medium">{method.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Card Details */}
                  {selectedPayment === 'card' && (
                    <div className="space-y-5 animate-fade-in">
                      <div>
                        <label className="text-sm text-muted-foreground mb-2 block">Card Number</label>
                        <input
                          type="text"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-3 rounded-xl bg-secondary border border-transparent focus:border-primary/50 text-sm placeholder:text-muted-foreground outline-none transition-all"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm text-muted-foreground mb-2 block">Expiry Date</label>
                          <input
                            type="text"
                            name="expiry"
                            value={formData.expiry}
                            onChange={handleInputChange}
                            placeholder="MM/YY"
                            className="w-full px-4 py-3 rounded-xl bg-secondary border border-transparent focus:border-primary/50 text-sm placeholder:text-muted-foreground outline-none transition-all"
                          />
                        </div>
                        <div>
                          <label className="text-sm text-muted-foreground mb-2 block">CVV</label>
                          <input
                            type="text"
                            name="cvv"
                            value={formData.cvv}
                            onChange={handleInputChange}
                            placeholder="123"
                            className="w-full px-4 py-3 rounded-xl bg-secondary border border-transparent focus:border-primary/50 text-sm placeholder:text-muted-foreground outline-none transition-all"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* UPI */}
                  {selectedPayment === 'upi' && (
                    <div className="animate-fade-in">
                      <label className="text-sm text-muted-foreground mb-2 block">UPI ID</label>
                      <input
                        type="text"
                        name="upiId"
                        value={formData.upiId}
                        onChange={handleInputChange}
                        placeholder="yourname@upi"
                        className="w-full px-4 py-3 rounded-xl bg-secondary border border-transparent focus:border-primary/50 text-sm placeholder:text-muted-foreground outline-none transition-all"
                      />
                    </div>
                  )}

                  {/* Net Banking */}
                  {selectedPayment === 'netbanking' && (
                    <div className="animate-fade-in">
                      <p className="text-muted-foreground text-sm">
                        You will be redirected to your bank's secure payment page after clicking "Pay Now".
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Step 3: Confirmation */}
              {currentStep === 3 && (
                <div className="glass-card p-6 lg:p-8 text-center animate-fade-in">
                  <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-primary" />
                  </div>
                  
                  <h2 className="font-display text-3xl font-bold mb-3">Booking Confirmed!</h2>
                  <p className="text-muted-foreground mb-8">
                    Your tickets have been sent to your email
                  </p>

                  <div className="glass-card p-6 bg-secondary/30 mb-8">
                    <div className="flex items-center gap-4 mb-4">
                      <Ticket className="w-8 h-8 text-primary" />
                      <div className="text-left">
                        <p className="font-medium">{ticketData.ticket.type} × {ticketData.ticket.quantity}</p>
                        <p className="text-sm text-muted-foreground">Booking ID: #DIS{Date.now().toString().slice(-8)}</p>
                      </div>
                    </div>
                    
                    <div className="text-left space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {ticketData.event.date} at {ticketData.event.time}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {ticketData.event.venue}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/" className="btn-primary">
                      Back to Home
                    </Link>
                    <button className="btn-outline">
                      Download Tickets
                    </button>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              {currentStep < 3 && (
                <div className="flex items-center justify-between mt-6">
                  <button
                    onClick={handlePrevStep}
                    className={`px-6 py-3 rounded-xl font-medium transition-colors ${
                      currentStep === 1 
                        ? 'invisible' 
                        : 'bg-secondary hover:bg-secondary/80'
                    }`}
                  >
                    Back
                  </button>
                  
                  <button
                    onClick={handleNextStep}
                    className="btn-primary"
                  >
                    {currentStep === 2 ? `Pay ₹${total.toLocaleString()}` : 'Continue'}
                  </button>
                </div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            {currentStep < 3 && (
              <div className="lg:col-span-1">
                <div className="glass-card p-6 lg:sticky lg:top-28">
                  <h3 className="font-display text-lg font-semibold mb-4">Order Summary</h3>

                  {/* Event Info */}
                  <div className="flex gap-4 mb-6 pb-6 border-b border-border">
                    <img
                      src={ticketData.event.image}
                      alt={ticketData.event.title}
                      className="w-20 h-20 rounded-xl object-cover"
                    />
                    <div>
                      <h4 className="font-medium text-sm mb-1">{ticketData.event.title}</h4>
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {ticketData.event.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {ticketData.event.time}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Ticket Details */}
                  <div className="space-y-3 mb-6 pb-6 border-b border-border">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">
                        {ticketData.ticket.type} × {ticketData.ticket.quantity}
                      </span>
                      <span>₹{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Platform Fee</span>
                      <span>₹{platformFee.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="flex items-center justify-between font-bold text-lg mb-6">
                    <span>Total</span>
                    <span className="gradient-text">₹{total.toLocaleString()}</span>
                  </div>

                  {/* Security Badges */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Lock className="w-4 h-4 text-primary" />
                      <span>256-bit SSL Encrypted</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <ShieldCheck className="w-4 h-4 text-primary" />
                      <span>100% Secure Checkout</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Checkout;
