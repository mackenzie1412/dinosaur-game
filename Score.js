export default class Score { 
    HIGH_SCORE_KEY = "highScore";
    score = 0;
    constructor(ctx,scaleRatio){
        this.ctx = ctx;
        this.canvas = ctx.canvas;
        this.scaleRatio = scaleRatio;
    }

    update(frameTimeDelta){
        this.score += frameTimeDelta * 0.01;
    }
    draw(){
        const highScore = Number(localStorage.getItem(this.HIGH_SCORE_KEY));
        const y = 20*this.scaleRatio;


        const fontSize = 20 * this.scaleRatio;
        this.ctx.font=`${fontSize}px serif`;
        this.ctx.fillStyle = "grey";
        const scoreX = this.canvas.width - 75 * this.scaleRatio;
        const highScoreX = scoreX - 125 * this.scaleRatio;

        const scorePadded = Math.floor(this.score).toString().padStart(6, 0);
        const highScorePadded = highScore.toString().padStart(6, 0);

        this.ctx.fillText(scorePadded, scoreX, y);
        this.ctx.fillText(highScorePadded, highScoreX, y);
    }
    setHIghScore(){
        const highScore = Number(localStorage.getItem(this.HIGH_SCORE_KEY));
        if(this.score > highScore){
            localStorage.setItem(this.HIGH_SCORE_KEY, Math.floor(this.score));

        }
    }
    reset(){
        this.score = 0;
    }
}