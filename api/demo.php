<?php
// Stateless demonstration only: no files, email, orders or database writes.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
function respond($status, $data) { http_response_code($status); if ($_SERVER['REQUEST_METHOD'] !== 'HEAD' && $status !== 204) echo json_encode($data); exit; }
$method = $_SERVER['REQUEST_METHOD'];
if (!in_array($method, ['GET','HEAD','POST'], true)) respond(405, ['error'=>'Method not allowed']);
$mode = $_GET['mode'] ?? '';
if ($mode === 'echo' || $mode === 'validate') {
 if ($method !== 'POST') respond(405, ['error'=>'Use POST']);
 if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) respond(415, ['error'=>'Use application/json']);
 $body = file_get_contents('php://input', false, null, 0, 8193);
 if (strlen($body) > 8192) respond(413, ['error'=>'Body too large']);
 $data = json_decode($body);
 if (json_last_error() !== JSON_ERROR_NONE) respond(400, ['error'=>'Invalid JSON']);
 if (!is_object($data)) respond(422, ['error'=>'Use a JSON object']);
 if ($mode === 'validate') { $q = $data->quantity ?? null; if (!is_int($q) || $q < 1 || $q > 20) respond(422, ['error'=>'quantity must be an integer from 1 to 20']); respond(200, ['valid'=>true]); }
 respond(200, ['method'=>$method,'received'=>$data]);
}
if ($method === 'POST') respond(405, ['error'=>'This route uses GET']);
$products = json_decode(file_get_contents(__DIR__ . '/../samples/products.json'), true);
if ($mode === 'search') { $q = strtolower(trim($_GET['q'] ?? '')); respond(200, ['items'=>array_values(array_filter($products, function($p) use ($q) { return strpos(strtolower($p['title']), $q) !== false; }))]); }
if ($mode === 'page') { $page=filter_var($_GET['page'] ?? 1,FILTER_VALIDATE_INT); $size=filter_var($_GET['size'] ?? 2,FILTER_VALIDATE_INT); if (!$page || $page < 1 || $page > 100 || !$size || $size < 1 || $size > 10) respond(400,['error'=>'Use page 1–100 and size 1–10']); respond(200,['items'=>array_slice($products,($page-1)*$size,$size),'total'=>count($products),'nextPage'=>$page*$size<count($products)?$page+1:null]); }
if ($mode === 'retry') { $attempt=(float)($_GET['attempt'] ?? 0); if ($attempt>=2) respond(200,['message'=>'Recovered on attempt 2']); respond(503,['error'=>'Temporary training failure']); }
if ($mode === 'delay') { $ms=min(250,max(0,(float)($_GET['ms'] ?? 0))); usleep((int)($ms*1000)); respond(200,['message'=>'Delayed response']); }
if ($mode === 'status') { $code=(int)($_GET['code'] ?? 0); if (!in_array($code,[200,204,400,404,422,429,500,503],true)) respond(400,['error'=>'Unsupported training status']); respond($code,$code===204?null:['message'=>'Training status '.$code]); }
respond(400,['error'=>'Choose a documented demo mode']);
