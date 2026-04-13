class StonePaperScissors {
    constructor() {
        this.playerScore = 0;
        this.computerScore = 0;
        this.choices = ['stone', 'paper', 'scissors'];
        this.choiceIcons = {
            stone: '✊',
            paper: '📄',
            scissors: '✂️'
        };
        
        this.initializeElements();
        this.attachEventListeners();
        this.updateUI();
    }
    
    initializeElements() {
        this.playerScoreElement = document.getElementById('player-score');
        this.computerScoreElement = document.getElementById('computer-score');
        this.playerChoiceIcon = document.getElementById('player-choice-icon');
        this.computerChoiceIcon = document.getElementById('computer-choice-icon');
        this.resultElement = document.getElementById('result');
        this.choiceButtons = document.querySelectorAll('.choice-btn');
        this.resetButton = document.getElementById('reset-btn');
    }
    
    attachEventListeners() {
        this.choiceButtons.forEach(button => {
            button.addEventListener('click', () => {
                const playerChoice = button.dataset.choice;
                this.playRound(playerChoice);
            });
        });
        
        this.resetButton.addEventListener('click', () => {
            this.resetGame();
        });
    }
    
    getComputerChoice() {
        const randomIndex = Math.floor(Math.random() * this.choices.length);
        return this.choices[randomIndex];
    }
    
    determineWinner(playerChoice, computerChoice) {
        if (playerChoice === computerChoice) {
            return 'tie';
        }
        
        if (
            (playerChoice === 'stone' && computerChoice === 'scissors') ||
            (playerChoice === 'paper' && computerChoice === 'stone') ||
            (playerChoice === 'scissors' && computerChoice === 'paper')
        ) {
            return 'player';
        }
        
        return 'computer';
    }
    
    playRound(playerChoice) {
        const computerChoice = this.getComputerChoice();
        const winner = this.determineWinner(playerChoice, computerChoice);
        
        // Update icons
        this.playerChoiceIcon.textContent = this.choiceIcons[playerChoice];
        this.computerChoiceIcon.textContent = this.choiceIcons[computerChoice];
        
        // Update scores and result
        if (winner === 'player') {
            this.playerScore++;
            this.resultElement.textContent = '🎉 You win! 🎉';
            this.resultElement.style.color = '#4caf50';
        } else if (winner === 'computer') {
            this.computerScore++;
            this.resultElement.textContent = '🤖 Computer wins! 🤖';
            this.resultElement.style.color = '#f44336';
        } else {
            this.resultElement.textContent = "🤝 It's a tie! 🤝";
            this.resultElement.style.color = '#ff9800';
        }
        
        this.updateUI();
        this.animateResult();
    }
    
    updateUI() {
        this.playerScoreElement.textContent = this.playerScore;
        this.computerScoreElement.textContent = this.computerScore;
    }
    
    resetGame() {
        this.playerScore = 0;
        this.computerScore = 0;
        this.playerChoiceIcon.textContent = '❓';
        this.computerChoiceIcon.textContent = '❓';
        this.resultElement.textContent = 'Game reset! Make your move!';
        this.resultElement.style.color = '#333';
        this.updateUI();
        
        // Add reset animation
        this.resultElement.style.animation = 'none';
        setTimeout(() => {
            this.resultElement.style.animation = 'glow 2s ease-in-out infinite';
        }, 10);
    }
    
    animateResult() {
        this.resultElement.style.transform = 'scale(1.05)';
        setTimeout(() => {
            this.resultElement.style.transform = 'scale(1)';
        }, 200);
    }
}

// Initialize the game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new StonePaperScissors();
});