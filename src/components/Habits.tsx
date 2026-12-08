
const habits = [
  { number: "01", title: "Be Proactive", description: "I naturally notice small things about people and like offering a genuine compliment when something stands out to me. It's a conscious choice. That kind of simple gesture can shift the mood, break the autopilot of everyday interactions and make them feel more present." },
  { number: "02", title: "Begin with the End in Mind", description: "I keep the person I want to grow into in mind in everything I do, using what I admire in others as inspiration to refine my direction. I know that who I am and what I want will continue to evolve, and I'm open to exploring new paths along the way. What matters is that, whatever direction I take, it stays true to who I am. I strive to keep growing, learning, and becoming a little closer to that version of myself, while staying open to everything I have yet to discover." },
  { number: "03", title: "Put First Things First", description: "I constantly remind myself of what truly deserves my time and energy: the people I love, the things that bring me joy, and taking care of myself. It's easy to get caught up in responsibilities, expectations, and everyday demands, but I try to remember that none of that should come at the expense of what matters most to me." },
  { number: "04", title: "Think Win-Win", description: "I've learned that my life is my own, and everyone has a different path to follow. Comparing my journey to someone else's is unfair to both of us. I don't see other people's achievements as something that takes away from my own, and I genuinely enjoy seeing the people around me succeed. When we stop treating life like a contest with only one winner, there’s much more room for everyone to move forward on their own terms." },
  { number: "05", title: "Seek First to Understand, Then to Be Understood", description: "To me, empathy means listening to people from their perspective, not my own. When someone shares an experience, it's easy to imagine how we would feel or react in their situation, but that doesn't necessarily mean we understand how they feel. I believe the best way to truly understand someone is to see things through their eyes, taking into account who they are and how they experience the world. It’s about letting people feel seen for who they are, rather than filtering their experiences through our own lens." },
  { number: "06", title: "Synergize", description: "One example of synergy in my life is spending creative time with a friend who is also into photography. We’re both used to being behind the camera rather than in front of it, but when we’re together, those roles blur. We genuinely admire each other's creative sensitivity, and being together encourages us to step outside our usual habits, experiment with new perspectives and take turns being both the photographer and the subject. The creative exchange doesn't stop there: we trade photos, share editing ideas and keep experimenting even after we go home. It isn't about making one big joint project; it's about how that back-and-forth sparks creativity and opens up possibilities that simply wouldn't occur when I'm shooting on my own." },
  { number: "07", title: "Sharpen the Saw", description: "For me, recharging is about slowing down and reconnecting with myself. Taking care of myself means nurturing different parts of my life and making space for the things that make me feel good. When I'm feeling balanced and present, these things come naturally: moving my body, eating well, writing in my journal, spending time with people I love, enjoying a good book or simply noticing the world around me. I genuinely enjoy these little moments, but they're often the first things I neglect when I get caught up in autopilot. Taking a step back helps me put things into perspective and remember what I want my everyday life to look like." },
];




export default function Habits() {
  return (
    <div className="habits-grid">
      {habits.map((habit) => (
        <article className="habit-card" key={habit.number}>
          <div className="habit-card-top">
            <span className="habit-number">{habit.number}</span>
          </div>

          <div className="habit-card-content">
            <h3>{habit.title}</h3>
            <p>{habit.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
