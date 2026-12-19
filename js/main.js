// Variables
let pieces = document.querySelectorAll("#pieces-container img");

let stack_order = [
    "large-triangle-1",
    "large-triangle-2",
    "medium-triangle",
    "small-triangle-1",
    "small-triangle-2",
    "square",
    "parallelogram"
];

// Functions
function update_stack_order() {

    stack_order.forEach(function(piece_id, index) {
        document.getElementById(piece_id).style.zIndex = index + 1;
    });

}

// Ready block
update_stack_order();

pieces.forEach(function(piece) {

    let rotation = parseFloat(getComputedStyle(piece).rotate) || 0;
    let start_x = 0;
    let start_y = 0;
    let original_left = 0;
    let original_top = 0;
    let is_dragging = false;

    // Mouse or touch pressed
    piece.addEventListener("pointerdown", function(event) {

        event.preventDefault();

        // Move piece to the front immediately
        let piece_index = stack_order.indexOf(piece.id);

        stack_order.splice(piece_index, 1);
        stack_order.push(piece.id);

        update_stack_order();

        start_x = event.clientX;
        start_y = event.clientY;

        original_left = piece.offsetLeft;
        original_top = piece.offsetTop;

        is_dragging = false;

        piece.setPointerCapture(event.pointerId);

    });

    // Mouse or touch moved
    piece.addEventListener("pointermove", function(event) {

        if (!piece.hasPointerCapture(event.pointerId)) {
            return;
        }

        let move_x = event.clientX - start_x;
        let move_y = event.clientY - start_y;

        // Only count as dragging after a small movement
        if (Math.abs(move_x) > 3 || Math.abs(move_y) > 3) {
            is_dragging = true;
        }

        if (is_dragging) {
            piece.style.left = (original_left + move_x) + "px";
            piece.style.top = (original_top + move_y) + "px";
        }

    });

    // Mouse or touch released
    piece.addEventListener("pointerup", function() {

        // Rotate if it was a click rather than a drag
        if (!is_dragging) {
            rotation += 45;
            piece.style.rotate = rotation + "deg";
        }

    });

});