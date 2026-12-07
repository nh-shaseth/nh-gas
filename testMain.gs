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
        throw new Error(`Given value "${actual}" does not match expected value "${expected}".`);
    } else {
        Logger.log(true);
        return true;
    }
}

/**
 * Logs the current global variables and what they are set to
 * 
 * @return {undefined}
 */
function getCurrentConfigSettings() {
  Logger.log(globals.getProperties());
}

/**
 * Test runScript() method
 * 
 * @return {mixed}
 */
function testRunScript() {
  return assertEqual(runScript(), undefined);
}

/**
 * Test setup() method
 * 
 * @return {mixed}
 */
function testSetup() {
  return assertEqual(setup(), undefined);
}

/**
 * Test upsertStudentRow() method
 * 
 * @return {mixed}
 */
function testUpsertStudentRow() {
  return assertEqual(upsertStudentRow(), undefined);
}
