/**
 * @name            Test New & Leaving Student Automation Script
 * @description     File for testing `main.gs` methods
 */

/**
 * Helper method for testing whether the given 'actual' value matches the 'expected' value, otherwise logs an error.
 * 
 * @param   {mixed}   actual    The value to check
 * @param   {mixed}   expected  The expected value to be returned from actual
 * @return  {boolean}
 */
function assertEqual(actual, expected) {
    if (actual !== expected) {
        Logger.log(`Expected ${expected}, got ${actual}`);
        throw new Error(`Expected ${expected}, got ${actual}`);
        return false;
    } else {
        return true;
    }
}

/**
 * Test method functionality for `runScript.gs`
 */
function testRunScript() {
    // console.assert(actual, expected, "Message");
    // console.assert(runScript());
    assertEqual(1, 1);
    assertEqual('', 0);
}