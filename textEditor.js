//To create the text Editor the OOP approach was used, hence all the classes
//TextOperation represents a single change made to the text
class TextOperation {
    constructor(type, char) {
        this.type = type; //add or delete
        this.char = char; //the character involved
    }
}
//this class is the logic for using a stack for undo
class SimpleEditor {
    constructor() { //runs when ' SimpleEditor()' is used
        this.text = ""; //starts with a blank slate (no text)
        this.history = []; //Starts with no memory
    }

    display() {
        console.log(`Current Text: "${this.text}"`);
        //visual to display current text
        console.log('---');
    }

    // adds text
    addChar(char) {
        this.text += char;
        const op = new TextOperation('add', char); //op is short for operation
        this.history.push(op);
        console.log(`Added: '${char}'`);
        this.display();
    }
    //deletes text (last characters)
    deleteChar() {
        if (this.text.length === 0) {
            console.log("Nothing to delete.");
            return;
        }

    const lastChar = this.text.slice(-1); //determines the last character
    this.text = this.text.slice(0, -1); //// Removes the last character from the string and updates the text.

    const op = new TextOperation('delete', lastChar);
    this.history.push(op);

    console.log(`Deleted last character: '#{lastChar}'`);
    this.display();
}

    //Undo feature

    undo() {
        if (this.history.length === 0) {
            console.log("Nothing to undo.");
            return;
        }

        //pop the last operaton from the stack
        const lastOp = this.history.pop();
        console.log(`Undoing ${lastOp.type} of '${lastOp.char}'...`);

        if (lastOp.type === 'add') {
            //to undo an "add" the last character is removed
            this.text = this.text.slice(0, -1);
        }   else if (lastOp.type === 'delete') {
            //to undo a delete the character is added back
            this.text += lastOp.char;
        }

        this.display();
    }
}

const tester = new SimpleEditor();

console.log("--- Running Edge Case E1: Undo Empty ---");
tester.undo(); 

console.log("--- Running Edge Case E2: Delete Empty ---");
tester.deleteChar();

console.log("--- Running Normal Case N1: Basic Typing ---");
tester.addChar('H');
tester.addChar('e');
tester.addChar('l');
tester.addChar('l');
tester.addChar('o');

console.log("--- Running Normal Case N2: Delete & Undo ---");
tester.deleteChar(); // Removes 'o'
tester.undo();       // Adds 'o' back

console.log("--- Running Edge Case E3: Sequential Undos ---");
// Current state is "Hello". History has 5 'add' operations.
tester.undo(); // Removes 'o'
tester.undo(); // Removes 'l'
tester.undo(); // Removes 'l'