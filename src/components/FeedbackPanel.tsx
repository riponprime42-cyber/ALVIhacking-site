import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Send, Star } from 'lucide-react';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { cn } from '@/src/lib/utils';

export function FeedbackPanel() {
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser || !message.trim()) return;

    setIsSubmitting(true);
    const path = 'feedback';
    try {
      await addDoc(collection(db, path), {
        uid: auth.currentUser.uid,
        userName: auth.currentUser.displayName || 'Anonymous',
        message: message.trim(),
        rating,
        createdAt: serverTimestamp()
      });
      setSubmitted(true);
      setMessage('');
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-black/40 border border-neon-green/30 p-8 rounded-2xl text-center"
      >
        <div className="w-16 h-16 bg-neon-green/20 text-neon-green rounded-full flex items-center justify-center mx-auto mb-6">
          <Send size={32} />
        </div>
        <h3 className="text-2xl font-bold uppercase tracking-tighter text-neon-green mb-2">Feedback Received</h3>
        <p className="text-white/40 text-sm font-mono uppercase tracking-widest mb-6">Thank you for helping us improve.</p>
        <button
          onClick={() => setSubmitted(false)}
          className="px-6 py-2 border border-neon-green/30 text-neon-green text-xs uppercase tracking-widest hover:bg-neon-green hover:text-black transition-all"
        >
          Submit Another
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bg-black/40 border border-white/10 p-8 rounded-2xl backdrop-blur-xl">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-cyber-blue/20 text-cyber-blue rounded-lg">
          <MessageSquare size={24} />
        </div>
        <div>
          <h3 className="text-2xl font-bold uppercase tracking-tighter">Feedback</h3>
          <p className="text-white/40 text-xs font-mono uppercase tracking-widest">Share your experience</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 ml-1">Rating</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={cn(
                  "p-2 transition-all",
                  rating >= star ? "text-neon-green scale-110" : "text-white/10 hover:text-white/30"
                )}
              >
                <Star size={24} fill={rating >= star ? "currentColor" : "none"} />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 ml-1">Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us what you think..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 text-white placeholder:text-white/10 focus:outline-none focus:border-cyber-blue/50 focus:bg-white/10 transition-all min-h-[120px] resize-none"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting || !auth.currentUser}
          className={cn(
            "w-full py-4 rounded-xl font-black uppercase tracking-[0.3em] text-sm transition-all flex items-center justify-center gap-2",
            auth.currentUser
              ? "bg-cyber-blue text-black hover:shadow-[0_0_20px_rgba(0,243,255,0.3)]"
              : "bg-white/5 text-white/10 cursor-not-allowed border border-white/5"
          )}
        >
          {isSubmitting ? (
            <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Send size={18} />
              Submit Feedback
            </>
          )}
        </button>
        
        {!auth.currentUser && (
          <p className="text-center text-[10px] text-red-500 uppercase tracking-widest font-bold">
            Please sign in to submit feedback
          </p>
        )}
      </form>
    </div>
  );
}
