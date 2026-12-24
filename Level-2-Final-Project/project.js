const quotes = [
  {
    quote: "The thought of affliction and wounds Is usually deeper than the affliction itself",
    author: "Mike Wardbey"
  },
  {
    quote: "The value of life lies not in the length of days, but in the use we make of them; a man may live long yet live very little",
    author: "Michel Eyquem"
  },
  {
    quote: "Until thought is linked with purpose there is no intelligent accomplishment",
    author: "James Allen"
  },
  {
    quote: "What you focus on expands.",
    author: "T. Harv Eker"
  },
  {
    quote: "bless that which you want.",
    author: "Huna Philosophy"
  },
  {
    quote: "nothing has meaning except for the meaning we give it",
    author: "T. Harv Eker"
  },
  {
    quote: "No thought lives in your head rent free",
    author: "Robert Allen"
  },
  {
    quote: "The secret of success in life is for a man to be ready for his time when it comes",
    author: "Benjamin Disraeli"
  },
  {
    quote: "No Man can climb out beyond the limitations of his own character",
    author: "John Morley"
  },
  {
    quote: "The only thing that walks back from the tomb with the mourners and refuses to be buried is the character of a man this is true. what a man is survives him. It can never be buried",
    author: "anonymous"
  },
  {
    quote: "To lead yourself, use your head;To lead others, use your heart",
    author: "anonymous"
  },
  {
    quote: "Success is not measured by what you’re leaving to, but by what you are leaving behind",
    author: "Chris Musgrove"
  },
  {
    quote: "Nothing can resist the human will that will stake even its existence on it’s stated purpose",
    author: "Benjamin Disraeli"
  },
  {
    quote: "Any leader ship that teaches you to depend on another race is a leader ship that will enslave you",
    author: "Marcus Garvey"
  },
  {
    quote: "it’s your decisions and not your conditions that determine your destiny",
    author: "Tony Robbins"
  },
  {
    quote: "Good communication is the bridge between confusion and clarity",
    author: "Eric Thomas"
  },
  {
    quote: "Greatness is remembering in the dark what the creator told you in the light",
    author: "Eric Thomas"
  },
  {
    quote: "We are what we think. all that we are arises with our thoughts. with our thoughts, we make our world",
    author: "Buddha"
  },
  {
    quote: "If you fail to plan you prepared to fail",
    author: "anonymous"
  },
  {
    quote: "It Is not enough to have a good mind; the main thing is to use it well",
    author: "Rene Descartes"
  },
  {
    quote: "experience is not what happens to a man; it is what a man does with what happens to him.",
    author: "Aldous Huxley"
  },
  {
    quote: "Tough Times create strong men, strong men create easy times, easy times create weak men, Weak men create tough times. Many will not understand, but you have to create warriors.",
    author: "anonymous"
  },
  {
    quote: "He who asks questions cannot avoid the answers.",
    author: "Cameroon Proverb"
  },
  {
    quote: "Your past does not equal your future",
    author: "anonymous"
  },
  {
    quote: "Success is the by product of failure",
    author: "Ken Brown"
  },
  {
    quote: "All communication is either a loving response or a cry for help.",
    author: "A Course in Miracles"
  },
  {
    quote: "Sometimes we need to trust that our disappointments may truly be opportunities in disguise.",
    author: "Tony Robbins"
  },
  {
    quote: "Habit is either the best of servants or the worst of masters.",
    author: "Nathaniel Emmons"
  },
  {
    quote: "No doesnt mean no it means next opportunity",
    author: "anonymous"
  },
  {
    quote: "Success is not about you but its up to you",
    author: "anonymous"
  },
  {
    quote: "Done is better than perfect",
    author: "anonymous"
  },
  {
    quote: "Nothing splendid has ever been achieved except by those who dared believe that something inside of them was superior to circumstance.",
    author: "Bruce Barton"
  },
  {
    quote: "I am the source of all my emotions. Nothing and no one can change how I feel except me. If I find myself in reaction to anything, I can change it in a moment.",
    author: "anonymous"
  },
  {
    quote: "A man’s character is his guardian divinity",
    author: "Heraclitus"
  },
  {
    quote: "The world makes way for the man who knows where he’s going",
    author: "anonymous"
  },
  {
    quote: "as long as we structure our lives in a way where our happiness is dependent upon something we cannot control, then we will experience pain.",
    author: "Tony Robbins"
  },
  {
    quote: "so if you ever feel angry or upset with someone, remember, it’s your rules that are upsetting you, not their behavior.",
    author: "Tony Robbins"
  },
  {
    quote: "A free man is free to acknowledge his fears, without hiding them, or hiding from them.",
    author: "David Deida"
  },
  {
    quote: "Nothing great will ever be achieved without great men, and men are great only if they are determined to be so.",
    author: "Charles de Gaulle"
  },
  {
    quote: "The only way a relationship will last is if you see your relationship as a place that you go to give, and not a place that you go to take.",
    author: "Tony Robbins"
  },
  {
    quote: "The key to wealth is to be more valuable.",
    author: "Tony Robbins"
  },
  {
    quote: "Don’t confuse movement for progress",
    author: "anonymous"
  },
  {
    quote: "Pressure doesn’t create negative behavior… Think of yourself as an orange… The only thing that comes out when the pressure is applied is what’s already inside the orange.",
    author: "Wayne Dyer"
  },
  {
    quote: "If you focus on what you left behind, you will never see what lies ahead.",
    author: "Gusteau"
  },
  {
    quote: "The great man is he that does not lose his child’s-heart.",
    author: "Mencius"
  },
  {
    quote: "Life is Cumulative.",
    author: "Tony Robbins"
  },
  {
    quote: "Trust your intuition and give of your heart; you’ll be surprised at the miracles that will occur.",
    author: "Tony Robbins"
  },
  {
    quote: "Strive for balance rather than perfection.",
    author: "Tony Robbins"
  },
  {
    quote: "You alone are responsible for what you do, don’t do, or how you respond to what’s done to you.",
    author: "Darren Hardy"
  },
  {
    quote: "We are what we repeatedly do.",
    author: "Aristotle"
  },
  {
    quote: "Your choices are only meaningful when you connect them to your desires and dreams.",
    author: "Darren Hardy"
  },
  {
    quote: "Whatever you vividly imagined, ardently desire, sincerely believe, and enthusiastically act upon..Must inevitably come to pass!",
    author: "Paul J. Meyer"
  },
  {
    quote: "Success is something you attract by the person you become.",
    author: "Darren Hardy"
  },
  {
    quote: "Your life comes down to this formula: You -> choice (decision) + behavior (action) + habit (repeated action) + compounded (time) = Goals",
    author: "Darren Hardy"
  },
  {
    quote: "Live Full and Die Empty.",
    author: "Les Brown"
  },
  {
    quote: "When you lack the motivation have the discipline to push through",
    author: "anonymous"
  },
  {
    quote: "The ultimate measure of a man is not where he stands in moments of comfort and convenience, but where he stands at times of challenge.",
    author: "Martin Luther King Jr"
  },
  {
    quote: "In order to grow, your identity must be whatever is required to grow.",
    author: "Alex Hormozi"
  },
  {
    quote: "The most convicted person will always win the fight.",
    author: "Alex Hormozi"
  },
  {
    quote: "Remember that you get in life what you tolerate. Put another way, you will get in life what you accept and expect you are worthy of.",
    author: "Darren Hardy"
  },
  {
    quote: "Find the line of expectations and then exceed it.",
    author: "Darren Hardy"
  },
  {
    quote: "Motivation without action leads to self-delusion.",
    author: "Darren Hardy"
  },
  {
    quote: "The only person you are destined to be come is the person you decide to be.",
    author: "Ralph Waldo Emerson"
  },
  {
    quote: "What’s wrong is always available if you look for it but so is what’s right.",
    author: "Tony Robbins"
  },
  {
    quote: "Casualness creates casualties.",
    author: "Jim Rohn"
  },
  {
    quote: "Let worry alarm you, but don’t let it conquer you.",
    author: "Jim Rohn"
  },
  {
    quote: "Success is the best revenge.",
    author: "Loida Lewis"
  },
  {
    quote: "Provide more service than you get paid for",
    author: "Les Brown"
  },
  {
    quote: "Creativity thinks up new things. Innovation does new things.",
    author: "Theodore Levitt"
  },
  {
    quote: "Blessings don’t come to you, blessings flow through you.",
    author: "Inky Johnson"
  },
  {
    quote: "The difference between great people and everyone else is that great people create their lives actively, while everyone else is created by their lives, passively waiting to see where life takes them next.",
    author: "Michael Gerber"
  },
  {
    quote: "Get up otherwise your comfort zone will destroy you.",
    author: "anonymous"
  },
  {
    quote: "Life is too short to be little",
    author: "Benjamin Disraeli"
  },
  {
    quote: "Remind yourself regularly that you are better than you think you are.",
    author: "David Schwartz"
  },
  {
    quote: "Action cures fear.",
    author: "David Schwartz"
  },
  {
    quote: "As a man thinketh in his heart so is he.",
    author: "James Allen"
  },
  {
    quote: "Act is the blossom of thought, and joy and suffering are its fruits.",
    author: "James Allen"
  },
  {
    quote: "Man Is the master of thought, the molder of character, and the maker and shaper of condition, environment, and destiny.",
    author: "James Allen"
  },
  {
    quote: "The Outer world of circumstance shapes itself to the inner world of thought, and both pleasant and unpleasant external conditions are factors, which make for the ultimate good of the individual.",
    author: "James Allen"
  },
  {
    quote: "Men do not attract that which they want, but that which they are.",
    author: "James Allen"
  },
  {
    quote: "To think confidently, act confidently.",
    author: "anonymous"
  },
  {
    quote: "Look at things not as they are, but as they can be. Visualization adds value to everything. A big thinker always visualizes what can be done in the future. He isn’t stuck with the present.",
    author: "David Schwartz"
  },
  {
    quote: "The genius thing that we did was, we didn't give up.",
    author: "Jay-Z"
  },
  {
    quote: "Make someone feel important and he cares about you. And when he cares about you, he does more for you.",
    author: "David Schwartz"
  },
  {
    quote: "Put service first and money takes care of itself.",
    author: "David Schwartz"
  },
  {
    quote: "Always Give people more than they expect to get.",
    author: "David Schwartz"
  },
  {
    quote: "Think right toward people.",
    author: "David Schwartz"
  },
  {
    quote: "To wait for the perfect set of conditions is to wait forever.",
    author: "David Schwartz"
  },
  {
    quote: "Nothing comes merely by thinking about it.",
    author: "John Wanamaker"
  },
  {
    quote: "Don't waste time and energy being discouraged. Don't berate yourself. Plan to win next time.",
    author: "anonymous"
  },
  {
    quote: "How you think when you lose determines how long it will be until you win.",
    author: "David Schwartz"
  },
  {
    quote: "We can turn setbacks into victories. Find the lesson, apply it, and then look back on defeat and smile.",
    author: "David Schwartz"
  },
  {
    quote: "Defeat is only a state of mind, and nothing more.",
    author: "David Schwartz"
  },
  {
    quote: "Have the courage to face your faults.",
    author: "anonymous"
  },
  {
    quote: "Desire, when harnessed , is power. Failure to follow desire, to do what you want to do most, pays the way to mediocrity.",
    author: "David Schwartz"
  },
  {
    quote: "The person determined to achieve maximum success learns the principal that progress is made one step at a time.",
    author: "David Schwartz"
  },
  {
    quote: "Commit this question to memory and use it to evaluate everything you do. “ Will this help take me where I want to go? “ If the answer is no, back off; if yes, press ahead.",
    author: "David Schwartz"
  },
  {
    quote: "remember: if you think you are weak, you are. If you think you’re inadequate, you are. If you think your second class, you are.",
    author: "David Schwartz"
  },
  {
    quote: "A wise man will be Master of His Mind A Fool will be its Slave .",
    author: "Publilius Syrus"
  },
  {
    quote: "Everyday in every way I am getting better and better.",
    author: "anonymous"
  },
  {
    quote: "Be still, and know that I am god",
    author: "anonymous"
  },
  {
    quote: "Procrastination is not a problem. Procrastination is always the symptom to a problem",
    author: "Myron Golden"
  },
  {
    quote: "You can no more change your environment or world by destroying things than you can your reflection by destroying the mirror.",
    author: "Neville Goddard"
  },
  {
    quote: "Live as though it was true.",
    author: "Neville Goddard"
  },
  {
    quote: "The truth can always be expressed at a child’s level of understanding. It just takes some thought.",
    author: "The Celestine Prophecy"
  },
  {
    quote: "If you are pained by external things, it is not they that disturb you, but your own judgment of them. And it is in your power to wipe out that judgment now.",
    author: "Marcus Aurelius"
  },
  {
    quote: "Don’t fake it till you make it, project it till you perfect it",
    author: "Myron Golden"
  },
  {
    quote: "Transmutation, not presumptuous denial , is the weapon of the master",
    author: "anonymous"
  },
  {
    quote: "Don’t start the day till you have it finished.",
    author: "Jim Rohn"
  },
  {
    quote: "We better spend some time preparing for our future because we are going to spend the rest of our lives there.",
    author: "anonymous"
  },
  {
    quote: "Selling is helping, not convincing.",
    author: "Mark Cuban"
  },
  {
    quote: "On the great days be great, and on the bad days be greater.",
    author: "Eric Thomas"
  },
  {
    quote: "Make The rest of your life the best of your life.",
    author: "Eric Thomas"
  },
  {
    quote: "Enjoyment appears at the boundary between boredom and anxiety, when the challenges are just balanced with a persons capacity to act.",
    author: "Mihaly Csikszentmihalyi"
  },
  {
    quote: "Assume nothing will happen as easily or smoothly as you hope",
    author: "Steve Magnus"
  },
  {
    quote: "Entertainment and distraction is the enemy of creation and learning. They will keep you in mediocrity.",
    author: "Benjamin Hardy"
  },
  {
    quote: "Give a 120% or don’t do it.",
    author: "Eric Thomas"
  },
  {
    quote: "Our behavior is heavily dependent on how we interpret the events that happen to us, not necessarily the objective reality of the events themselves.",
    author: "James Clear"
  },
  {
    quote: "The best is the enemy of the good",
    author: "Voltaire"
  },
  {
    quote: "Your thoughts are your reactions to the incident always.",
    author: "Eric Butterworth"
  },
  {
    quote: "Men are men and life is life, and we must deal with them as they are; and if we want to change them, you must deal with them in the form in which they Exist.",
    author: "Richard Wright"
  },
  {
    quote: "never be a minion, always be an owner.",
    author: "Cornelius Vanderbilt"
  },
  {
    quote: "I would rather have a mind opened by wonder than one closed by belief.",
    author: "Gerry Spence"
  },
  {
    quote: "people have a hard time, letting go of their suffering. Out of a fear of the unknown, they prefer suffering that is familiar.",
    author: "Thich Nhat Hanh"
  },
  {
    quote: "the path to self actualization isn't to try to improve ourselves because we think we're not enough, but to let go of the illusion that we're not already enough as we are",
    author: "anonymous"
  }
];


// - Show a welcome message( this will include the days quote section)


function getTimeOfDay () {
    const time = new Date().getHours()

    if (time >= 5 && time <= 12) {
        return "Good Morning";
    } else if (time > 12 && time <= 17 ) {
        return "Good Afternoon";
    } else if (time > 17 && time <= 21) {
        return "Good Evening";
    } else {
        return "Have a Good Night";
    }
}


// - Get the weather 
// - Select a Quote for quote section in quote of the day
// - Add a Task
// - Delete a task
// - Render tasks 
//     - for both in progress and complete
// - Show a pop up message on submit on contact page



