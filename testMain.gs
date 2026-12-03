/**
 * @name            Test New & Leaving Student Automation Script
 * @description     Used for testing methods from the file `main.gs`
 */



/**
 * Helper method for testing whether the given 'actual' value matches the 'expected' value, otherwise logs an error.
 * 
 * @param   {mixed}   actual    The value to check
 * @param   {mixed}   expected  The expected value to be returned from actual
 * @return  {mixed}
 */
function assertEqual(actual, expected) {
    if (actual !== expected) {
        // Logger.log(`Expected ${expected}, got ${actual}`);
        throw new Error(`Expected ${expected}, got ${actual}`);
    } else {
        return true;
    }
}

/**
 * Test runScript() method
 * 
 * @return {undefined}
 */
function testRunScript() {
    assertEqual(runScript(), undefined);
}

/**
 * Test setup() method
 * 
 * @return {undefined}
 */
function testSetup() {
  assertEqual(setup(), undefined);
}